# Network — Project context archive

> Generated 2026-12-18 from `Projects/Network`. Complete included text files are embedded below.

## Project metadata

- Name: `Network`
- Greek sin: kappa
- Era: II — The Sins of Eternity and Decay
- Sin: Kappa
- Subtitle: A Linux C networking experiment with packet models, serializers, address helpers, and raw-socket routines.
- Description: Network contains a C header and three source files for representing Ethernet, IPv4, and ICMP data, converting several structures to byte buffers, displaying fields, and opening Linux raw sockets. The repository also builds a command-line Ethernet demo.
- GitHub repository: https://github.com/IhitplayzYT/Network
- Technology stack: C, Linux, Raw Sockets, Ethernet, IPv4, ICMP
- Source directory: `Projects/Network/`
- Included readable files: 8 (39,689 bytes)
- Excluded paths/assets: 4 (168,872 bytes)

## Directory and file inventory

```text
Network/
  .vscode/
  .vscode/settings.json
  constructor.c
  constructor.o [excluded; 9,912 bytes]
  helper.c
  helper.o [excluded; 64,592 bytes]
  Makefile
  Networks [excluded; 76,928 bytes]
  Networks.c
  Networks.h
  Networks.o [excluded; 17,440 bytes]
  README.md
  temp
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 473,356 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# Network Library

A low-level C networking library for constructing, sending, and receiving network packets at the Ethernet, IP, and ICMP layers.

## Overview

This library provides a comprehensive set of tools for network packet manipulation, including:
- ICMP echo request/reply (ping) functionality
- IP packet construction and parsing
- Ethernet frame creation and transmission
- MAC address manipulation and conversion
- Raw socket operations for Linux systems

## Why This Library

This library is designed for educational purposes and low-level network programming tasks where you need:
- Full control over packet headers at multiple network layers
- Understanding of network protocol internals
- Custom packet crafting for network testing and analysis
- Learning about network stack implementation details

## Dependencies

### System Requirements
- Linux operating system (uses Linux-specific socket headers)
- GCC compiler with C2x support
- Root/sudo privileges (required for raw socket operations)

### Build Dependencies
- Standard C library (libc)
- Linux kernel headers:
  - `arpa/inet.h` - Network address conversion
  - `sys/socket.h` - Socket API
  - `sys/types.h` - System data types
  - `ifaddrs.h` - Interface address operations
  - `linux/if_ether.h` - Ethernet protocol definitions
  - `linux/if_packet.h` - Packet socket operations
  - `net/ethernet.h` - Ethernet header structures

## Installation

### Clone or Download
```bash
cd /path/to/Network
```

### Build
```bash
make
```

This will compile the source files and create the `Networks` executable.

### Clean Build Artifacts
```bash
make clean
```

## Usage

### Running the Ethernet Frame Sender

The main program sends custom Ethernet frames with IP payloads:

```bash
sudo ./Networks <INTERFACE> <SRC_MAC> <DST_MAC> <SRC_IP> <DST_IP> <MSSG> <MSSG_LEN>
```

#### Parameters:
- `INTERFACE` - Network interface name (e.g., `eth0`, `wlan0`)
- `SRC_MAC` - Source MAC address (format: `AA:BB:CC:DD:EE:FF` or `AABB.CCDD.EEFF`)
- `DST_MAC` - Destination MAC address
- `SRC_IP` - Source IP address (format: `192.168.1.1`)
- `DST_IP` - Destination IP address
- `MSSG` - Message payload to send
- `MSSG_LEN` - Length of message (optional, defaults to message length)

#### Example:
```bash
sudo ./Networks eth0 00:11:22:33:44:55 66:77:88:99:AA:BB 192.168.1.100 192.168.1.1 "Hello" 5
```

### Using as a Library

Include the header in your C program:
```c
#include "Networks.h"
```

Compile with the object files:
```bash
gcc -o your_program your_program.c Networks.o helper.o constructor.o
```

## API Reference

### Core Data Structures

#### IP Packet
```c
typedef struct s_ip {
    i32 srcaddr;      // Source IP address (packed)
    i32 dstaddr;      // Destination IP address (packed)
    i16 id;           // Packet ID
    Type type:3;      // Protocol type (ICMP, TCP, UDP, Raw)
    Layer payload;    // Payload data
} Ip;
```

#### ICMP Packet
```c
typedef struct s_icmp {
    Type type:3;      // ICMP type (echo, echo_reply)
    i16 size;         // Payload size
    i8 *header;       // ICMP header data
} Icmp;
```

#### Ethernet Frame
```c
typedef struct s_ether {
    EtherType protocol; // Ethernet type (IP, ARP)
    Mac src, dst;       // Source and destination MAC addresses
    Ip* payload;        // IP payload
} Ethernet;
```

#### MAC Address
```c
typedef struct s_mac {
    i8 addr[6];        // 6-byte MAC address
} Mac;
```

### Key Functions

#### IP Operations
- `Ip *init_ip(Type type, i8 *src, i8 *dst, i16 id)` - Create IP packet
- `Bytestr *eval_ip(Ip *ip)` - Serialize IP packet to bytes
- `void show_ip(Ip *ip, i8 flag)` - Display IP packet information
- `i32 ipaddr(i8 *ipstr)` - Convert IP string to packed integer
- `i8 *ipstr(i32 addr)` - Convert packed integer to IP string

#### ICMP Operations
- `Icmp *init_icmp(Type type, i8 *data, i16 size)` - Create ICMP packet
- `Bytestr *eval_icmp(Icmp *icmp)` - Serialize ICMP packet to bytes
- `void show_icmp(Icmp *icmp, i8 flag)` - Display ICMP packet information
- `i8 _sendping(i8 *src, i8 *dst, i8 *mssg, i16 len)` - Send ICMP echo request

#### Ethernet Operations
- `Ethernet *init_ether(Mac *src, Mac *dst, EtherType type)` - Create Ethernet frame
- `Bytestr *eval_ether(Ethernet *ether)` - Serialize Ethernet frame to bytes
- `void show_ether(Ethernet *pkt, i8 flag)` - Display Ethernet frame information
- `i32 setup_ether_sock(i8 *interface, Mac *srcmac)` - Setup Ethernet socket
- `int _sendether(i32 sock, Ethernet *eth)` - Send Ethernet frame

#### MAC Address Operations
- `Mac *to_macs(i8 *str)` - Convert MAC string to Mac struct
- `Mac *to_mac(i64 arg)` - Convert packed integer to Mac struct
- `i8 *mac2str(Mac *mac)` - Convert Mac struct to string
- `i8 *mac2strf(Mac *mac)` - Convert Mac struct to formatted string
- `void show_mac(Mac *m, i8 x)` - Display MAC address

#### Utility Functions
- `i16 checksum(i8 *str, i16 size)` - Calculate internet checksum
- `void print_hex(void *ptr, i32 n)` - Print hex dump of memory
- `void freeall(void *first, ...)` - Free multiple pointers
- `i16 iftoidx(i8 *interface)` - Get interface index from name

## Examples

### Sending a Ping (ICMP Echo Request)

```c
#include "Networks.h"

int main() {
    init(); // Initialize with sudo check
    
    char *src = "192.168.1.100";
    char *dst = "8.8.8.8";
    char *message = "Hello";
    int len = 5;
    
    i8 result = sendping(src, dst, message, len);
    if (result == 0) {
        printf("Ping successful\n");
    } else {
        printf("Ping failed with error %d\n", result);
    }
    
    return 0;
}
```

### Creating and Sending an IP Packet

```c
#include "Networks.h"

int main() {
    init();
    
    // Create IP packet
    Ip *ip = init_ip(ICMP, "192.168.1.100", "8.8.8.8", 0);
    if (!ip) {
        fprintf(stderr, "Failed to create IP packet\n");
        return -1;
    }
    
    // Create ICMP payload
    char data[] = "Hello";
    Icmp *icmp = init_icmp(echo, data, sizeof(data));
    if (!icmp) {
        free(ip);
        return -1;
    }
    
    ip->payload.ip_pkt = icmp;
    
    // Setup socket and send
    i32 sock = setup_ip_sock();
    if (!sock) {
        FREE(ip, icmp);
        return -1;
    }
    
    int result = send_ip(sock, ip);
    printf("Send result: %d\n", result);
    
    close(sock);
    FREE(ip, icmp);
    return 0;
}
```

### Creating an Ethernet Frame

```c
#include "Networks.h"

int main() {
    init();
    
    // Create MAC addresses
    Mac *src = to_macs("00:11:22:33:44:55");
    Mac *dst = to_macs("AA:BB:CC:DD:EE:FF");
    
    // Create Ethernet frame
    Ethernet *ether = init_ether(src, dst, e_IP);
    if (!ether) {
        FREE(src, dst);
        return -1;
    }
    
    // Create IP payload
    Ip *ip = init_ip(Raw, "192.168.1.100", "192.168.1.1", 0);
    if (!ip) {
        FREE(src, dst, ether);
        return -1;
    }
    
    ether->payload = ip;
    
    // Setup socket and send
    i32 sock = setup_ether_sock("eth0", src);
    if (!sock) {
        FREE(src, dst, ether, ip);
        return -1;
    }
    
    int result = _sendether(sock, ether);
    printf("Send result: %d\n", result);
    
    close(sock);
    FREE(src, dst, ether, ip);
    return 0;
}
```

## Architecture

### File Structure
- `Networks.h` - Header file with type definitions, macros, and function declarations
- `Networks.c` - Main program and initialization
- `constructor.c` - Constructor functions for data structures
- `helper.c` - Helper functions for packet manipulation and conversion
- `Makefile` - Build configuration

### Layer Architecture
```
Application Layer
       ↓
Ethernet Layer (init_ether, eval_ether, show_ether)
       ↓
IP Layer (init_ip, eval_ip, show_ip)
       ↓
ICMP Layer (init_icmp, eval_icmp, show_icmp)
       ↓
Raw Socket Layer (setup_ip_sock, setup_ether_sock)
```

## Important Notes

### Privileges
This library requires root/sudo privileges because:
- Raw socket creation requires CAP_NET_RAW capability
- Packet header manipulation needs elevated permissions
- Network interface operations need admin access

Always run with sudo:
```bash
sudo ./Networks <arguments>
```

### Platform Limitations
- Linux-specific (uses Linux socket headers)
- Requires C2x compatible compiler
- Not portable to Windows or macOS without significant modifications

### Error Handling
Functions return NULL or 0 on failure. Always check return values:
```c
Ip *ip = init_ip(...);
if (!ip) {
    // Handle error
}
```

## Troubleshooting

### "Run with sudo" Error
The library checks for root privileges. Run with sudo:
```bash
sudo ./Networks <arguments>
```

### Socket Creation Failed
- Ensure you're running as root
- Check that the network interface exists: `ip link show`
- Verify firewall rules aren't blocking raw sockets

### Interface Not Found
- List available interfaces: `ip link show` or `ifconfig`
- Use the correct interface name (e.g., `eth0`, `wlan0`, `ens33`)

### MAC Address Format
Supported formats:
- Colon-separated: `AA:BB:CC:DD:EE:FF`
- Dot-separated: `AABB.CCDD.EEFF`

## License

This is an educational project. Use responsibly and in accordance with your local laws and network policies.

## Contributing

This is a learning project. Feel free to:
- Fix bugs
- Add new protocol support
- Improve documentation
- Enhance error handling

## Safety Warning

This library operates at the network layer and can:
- Send arbitrary network packets
- Potentially bypass network security measures
- Be used for network reconnaissance

Use only on networks you own or have explicit permission to test. Misuse may be illegal in your jurisdiction.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `constructor.o` — binary or non-UTF-8 asset; 9,912 bytes
- `helper.o` — binary or non-UTF-8 asset; 64,592 bytes
- `Networks` — binary or non-UTF-8 asset; 76,928 bytes
- `Networks.o` — binary or non-UTF-8 asset; 17,440 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `helper.c`
- 19: `void print_hex(void *ptr, i32 n) {`
- 25: `else printf("     "); }`
- 103: `else printf("-------------\n\n");`
- 175: `else if(str[i] >= 'a' && str[i] <= 'f'){ret += ((str[i] -'a'+10) * k);}`
- 383: `else if (rawicmp->type == 0 && rawicmp->code == 0) {t = echo_reply;}`
- 414: `struct sockaddr_in sock;`
- 433: `struct timeval t;`
- 443: `struct ifaddrs * head,* p;`
- 465: `struct timeval t;`
- 466: `struct sockaddr_ll sock;`
- 504: `else if (x == 1){`
- 571: `struct s_Tok_ret *tokens= tokenise(str, delim);`
- 578: `else if (tokens->n == 3) {`
- 623: `return concat_bs(b1,b2);`
- 648: `void freeall(void * first,...){`
- 660: `return init_bytestr(raw, len(raw));`
- 686: `i16 freq(i8* str, i8 c) {`
- 694: `struct s_Tok_ret * tokenise(i8* str, char delim) {`
- 696: `struct s_Tok_ret *tokens = (struct s_Tok_ret*)malloc(sizeof(struct s_Tok_ret));`

### `Networks.c`
- 12: `void init() {`
- 21: `int main(int argc,char * argv[]) {`
- 25: `else if (argc == 2) {`
- 31: `else if (argc == 3){`
- 36: `else if (argc == 4){`
- 48: `else printf(".%d",ret);`
- 57: `boolean ping(char * message,char * src,char * dst,int npackets,int mssg_len){`
- 70: `else printf(".%d",ret);`
- 81: `int main(int argc,char * argv[]){`

### `Networks.h`
- 24: `#define public __attribute__((visibility("default")))`
- 25: `#define private static`
- 26: `#define packed __attribute__((packed))`
- 27: `#define internal __attribute__((visibility("hidden")))`
- 28: `#define SRC`
- 29: `#define show(x,y) _Generic((x),\`
- 36: `#define eval(x) _Generic((x),\`
- 42: `#define mkmac(x) _Generic((x),\`
- 46: `#define FREE(...) freeall(__VA_ARGS__,NULL)`
- 48: `#define MAX_PACKET_SIZE 2048`
- 49: `#define SRC_ADDR "0.0.0.0"`
- 50: `#define SRC_MAC "00:00:00:00:00:00"`
- 51: `#define TIMEOUT (1)`
- 52: `#define sendping(src,dst,mssg,len) _sendping((i8*)src,(i8*)dst,(i8*)mssg,(i16)len)`
- 53: `#define sendether () _sendether()`
- 56: `#define strcomp strcmp`
- 57: `#define len strlen`
- 58: `#define stoi atoi`
- 59: `#define zero(ptr,size) memset(ptr,0,size)`
- 60: `#define memcopy(dest,src,size) memcpy(dest,src,size)`
- 61: `#define copy(dest,src,size) memcpy(dest,src,size)`
- 62: `#define strncopy(dest,src,size) strncpy(dest,src,size)`
- 63: `#define endian(x) ntohs(x)`
- 64: `#define endian16(x) htons(x)`
- 65: `#define boolean bool`
- 66: `#define true 1`
- 67: `#define false 0`
- 71: `enum e_t{unset,e_IP = 0x0800,e_ARP=0x0806}packed;`
- 72: `typedef enum e_t EtherType;`
- 74: `enum public e_type{`
- 84: `typedef enum e_type Type;`
- 86: `struct s_rawicmp{   // 5 bytes`
- 92: `typedef struct s_rawicmp Raw_icmp;`
- 94: `struct s_icmp{`
- 100: `typedef struct s_icmp Icmp;`
- 102: `union layer{`
- 106: `typedef union layer Layer;`
- 108: `struct s_ip{`
- 119: `typedef struct s_ip Ip;`
- 121: `struct s_raw_ip{    // 20 Bytes`
- 138: `struct s_ping {`
- 143: `typedef struct s_ping Ping;`
- 145: `typedef struct s_raw_ip Raw_ip;`
- 147: `struct s_mac{`
- 151: `typedef struct s_mac Mac;`
- 153: `struct s_ether{`
- 158: `typedef struct s_ether Ethernet;`
- 160: `struct s_ether_raw{`
- 164: `typedef struct s_ether_raw Raw_Ethernet;`
- 166: `struct s_bytestr{`
- 171: `typedef struct s_bytestr Bytestr;`
- 173: `struct s_Tok_ret {`
- 179: `int main(int,char**);`
- 219: `i8 hexval(char c);`
- 220: `i16 freq(i8*, i8);`
- 221: `struct s_Tok_ret * tokenise(i8*, char);`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.vscode/settings.json`

- 214 bytes; 11 lines; SHA-256 `c9727aa0a9918309a0b5e1f59fbcbd1664fbadb0bde1db7b56359ebca6dc7890`.

```json
{
    "files.associations": {
        "networks.h": "c",
        "string.h": "c",
        "stdoslib.h": "c",
        "inet.h": "c",
        "unistd.h": "c",
        "sstream": "c",
        "ethernet.h": "c"
    }
}
```

### `constructor.c`

- 1,441 bytes; 63 lines; SHA-256 `39d2bdcf5569891c7351139b7906c8fe903339005f23c9c55c314e3bc73b4a72`.

```c
#include "Networks.h"
extern i32 global_id;
/*
*
*    CONTAINS CONSTRUCTORS
*
*/


public Ip * init_ip(Type t,i8* s,i8* d,i16 id){
if (!t || !s || !d ) return (Ip*)0;
Ip * ip = (Ip*)malloc(sizeof(Ip));
if (!ip) return (Ip *)0;
ip->id = (!id)? global_id++:id;
ip->type = t;
ip->srcaddr = ipaddr(s);
ip->dstaddr = ipaddr(d);
ip->payload.ip_pkt = (Icmp*)0;
if (!ip->dstaddr){free(ip);return (Ip*)0;}
return ip;
}

public Icmp * init_icmp(Type type,i8* data,i16 size){
if (!data || !size){return (Icmp*)0;}
Icmp * icmp = (Icmp*)malloc(sizeof(Icmp));
if (!icmp) {return (Icmp*)0;}
icmp->type = type;
icmp->size = size;
icmp->header = data;
return icmp;
}

public Ping * init_ping(i8* str,i16 len,i16 id,i16 seq){
if (!len || !str) return (Ping *)0;
if (!id) id = rand() % 50000;
Ping * ping = (Ping *)malloc(sizeof(Ping) + len);
if (!ping) return (Ping*)0;
ping->id = id;
ping->seq = seq;
memcopy(ping->data,str,len);
return ping;
}

public Ethernet * init_ether(Mac* src,Mac* dst,EtherType type){
if (!src || !dst || !type) return (Ethernet*)0;
Ethernet * ether = (Ethernet*)malloc(sizeof(Ethernet));
if (!ether) return (Ethernet*)0;
ether->protocol = type;
ether->src = *src;
ether->dst = *dst;
ether->payload = (Ip*)0;
return ether;
}

public Bytestr* init_bytestr(i8* str,i16 n){
if (!*str || !n) return (Bytestr*)0;
Bytestr * bs = (Bytestr*)malloc(sizeof(Bytestr
) + n);
if (!bs) return (Bytestr*)0;
bs->data = str;
bs->len = n;
return bs;
}
```

### `helper.c`

- 19,622 bytes; 726 lines; SHA-256 `0efd5f166bcc4af7c4c37407fb3c34a8b009f84d7ba7416c2aaab8506727e793`.

```c
#include <ctype.h>
#include <ifaddrs.h>
#include <linux/if_ether.h>
#include <netinet/in.h>
#include <linux/if_packet.h>
#include <net/ethernet.h>
#include <stdio.h>
#include <sys/socket.h>
#include "Networks.h"
extern int seq,id;


/**
 * @brief Prints hex of the ptr provided
 * @param ptr Pointer to memory location being printed
 * @param n NO of bytes to print the hex of
 * @return void
 */
void print_hex(void *ptr, i32 n) {
i32 i, j;
i8 *data = (i8*)ptr;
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


/**
 * @brief Prints an ICMP packet with it's fields
 * @param icmp The pointer to the icmp packet being printed
 * @param df when true prints the underling payload
 * @return void
 */
public void show_icmp(Icmp* icmp,i8 df){
if (!icmp){return;}
printf("\n---ICMP HEADER---\nType : %s\nSize : %d Bytes\n",(icmp->type == None)?"Default":(icmp->type == echo)?"Echo":(icmp->type == echo_reply)?"Echo Reply":"Invalid Type",icmp->size);
if (icmp->type == echo || icmp->type == echo_reply){
Ping * ping = (Ping *)icmp->header;
printf("Id: %d\nSeq: %d\n",endian(ping->id),endian(ping->seq));
}
if (df) print_hex(icmp->header,icmp->size);
printf("-------------\n\n");
}

/**
 * @brief Prints an Ethernet struct with it's fields
 * @param pkt The pointer to the ethernet struct being printed
 * @param df when true prints the underling payload
 * @return void
 */
public void show_ether(Ethernet* pkt,i8 df){
printf("---Ethernet---\nPROTOCOL: %s\nSRC: %s\nDST: %s\n\n<PAYLOAD>\n",(pkt->protocol == 0)?"UNSET":(pkt->protocol == 0x08)?"IP":(pkt->protocol = 0x0806)?"ARP":"UNDEFINED",mac2strf(&pkt->src),mac2strf(&pkt->dst));
if(df && pkt->payload->type == ICMP){show_ip(pkt->payload,1);}
printf("\n--------------\n");
}

/**
 * @brief Prints the byte string struct
 * @param bs The pointer to the Bytestring struct being printed
 * @param flag when true prints the length
 * @return void
 */
public void show_bs(Bytestr* bs,i8 flag){
if (!bs) return;
if (flag) printf("[%d]-",bs->len);
printf("[%s]\n",bs->data);
}


/**
 * @brief Prints the Payload of Icmp packet
 * @param icmp The pointer to the Icmp packet being printed
 * @param df when true prints the header in hex
 * @return void
 */
public void helper_ip_icmp(Icmp* icmp,i8 df){
if (!icmp){return;}
printf("\n  [Payload]\n\tType : %s\n\tSize : %d Bytes\n\t",(icmp->type == None)?"Default":(icmp->type == echo)?"Echo":(icmp->type == echo_reply)?"Echo Reply":"Invalid Type",icmp->size);
if (icmp->type == echo || icmp->type == echo_reply){
Ping * ping = (Ping *)icmp->header;
printf("Id: %d\n\tSeq: %d\n",endian(ping->id),endian(ping->seq));
}
if (df) print_hex(icmp->header+4,icmp->size-sizeof(Ping)-1);
printf("-------------\n\n");
}

/**
 * @brief Prints the Ip packet
 * @param ip The pointer to the IP packet being printed
 * @param flag when true prints the header in hex 
 * @return void
 */
public void show_ip(Ip* ip,i8 flag){
if (!ip) return;
printf("\n---IP HEADER---\nID : %d\nType : %s\n[ %s ] -> [ %s ]\n   (SRC)      ->     (DST)\n",ip->id,(ip->type == TCP)?"TCP":(ip->type == UDP)?"UDP":(ip->type == ICMP)?"ICMP":(ip->type == Raw)?"Raw":(ip->type == echo)?"Echo":(ip->type = echo_reply)?"Echo Reply":"None",ipstr(ip->srcaddr),ipstr(ip->dstaddr));
if (ip->payload.ip_pkt) helper_ip_icmp((Icmp*)ip->payload.ip_pkt,flag);
else printf("-------------\n\n");
}


/**
 * @brief Converts a IP address string into 32 bit packed IPv4 integer
 * @param ipstr The pointer to the IP packet being printed
 * @return 32 bit integer 
 */
public i32 ipaddr(i8* ipstr){
i8 a[4] = {0},*p,c = 0;
i32 ret;
for (p = ipstr;*p;p++){
if (*p == '.' || *p == '-' || *p == ':') c++;
else{
a[c] *= 10;
a[c] += *p - '0';
}}
ret = (a[3] << 24) | (a[2] << 16) | (a[1] << 8) | a[0];
return ret;
}

/**
 * @brief Converts a 32 bit packed IPv4 integer into an IP address string
 * @param addr The pointer to the IP packet being printed
 * @return IP address as a string
 */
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

/**
 * @brief Helper fxn for len [MACRO]
 * @param str
 * @return 16 bit unsigned length
 */
public i16 _len(i8* str){
i8* p = str;
for (;*p;p++);
return (p - str);
}

/**
 * @brief Helper fxn for usage [MACRO]
 * @param name
 * @return void 
 */
public void usage_ip(i8* name){
fprintf(stderr,"Usage : %s <Dest_IP> [MSSG] [Mssg_len]\n",name);
}
public void usage_ether(i8* name){
fprintf(stderr,"Usage : %s <INTERFACE> <SRC_MAC> <DST_MAC> <SRC_IP> <DST_IP> <MSSG> <MSSG_LEN>\n",name);
}

/**
 * @brief Converts a hex string into ascii value 
 * @param str Hex string to be converted
 * @return i8 returns a single scii code
 */
public i8 hex2ascii(i8* str){
i8 t = len(str) - 1;
i8 ret=0,k=1;
for (int i = t; i > -1 ;i--){
if (str[i] >= 'A' && str[i] <= 'F'){ret += ((str[i] -'A'+10) * k);}
else if(str[i] >= 'a' && str[i] <= 'f'){ret += ((str[i] -'a'+10) * k);}
else{ ret += ((str[i] - '0') * k);}
k *= 16;
}
return ret;
}

/**
 * @brief Converts a ascii value into a hex string
 * @param x AScii value to be converted
 * @return string returns the string hex representation
 */
public i8* ascii2hex(i8 x){
if (!x) return (i8*)0;
i8* ret = (i8*)malloc(3);
*ret = *(ret+1) = *(ret+2) = 0;
if (!ret) return (i8*)0;
while (x > 16) {
i8 rem = x % 16;
if (rem > 9) ret[1] = 'A' + (rem-10);
else ret[1] = '0' + rem;
x /= 16;
}
if (x > 9) ret[0] = 'A' + (x-10);
else ret[0] = x + '0';
return ret;
}

public int _sendether(i32 sock, Ethernet * eth){
if (!sock | !eth) return 0;
/*FIXME: Issue in this*/Bytestr * bs = eval(eth);
if (!bs) return 0;
int ret = send(sock, bs->data, bs->len, 0);
return ret;
}


/**
 * @brief sends a ping request
 * @param src the source ip string 
 * @param dst the destination ip string 
 * @param mssg the message to be transmitted in the packet
 * @param len the length of the message to eb sent 
 * @return i8 return 0 for success else fail 
 */
public i8 _sendping(i8* src,i8*dst,i8* mssg,i16 len){
if (!*src || !*dst || !*mssg) return 1;  //  Checking for NULL args
Ping * str = init_ping((i8*)mssg,len+1,endian((i32)id),endian((i32)seq)); // To init the ping packet
seq++;  // To manage the autoincrementation of the seq inorder to have unqiue IDs
if (!str) return 2;
Icmp *pkt = init_icmp(echo,(i8*)str,sizeof(Ping) + len+1);   // To init the Icmp packet
if (!pkt) return 3;
Ip* ip = init_ip(ICMP,(i8*)src,(i8*)dst,0);
if (!ip) return 4;
ip->payload.ip_pkt = pkt;
i32 sock = setup_ip_sock();
if (!sock) {close(sock);free(ip->payload.ip_pkt);free(ip);return 5;}

int x = send_ip(sock,ip);
if (!x){close(sock);free(ip->payload.ip_pkt);free(ip);return 6;}
Ip* reply = recv_ip(sock);
if (!reply){
    close(sock);free(ip->payload.ip_pkt);free(ip);free(reply);return 7;}
close(sock);
free(ip->payload.ip_pkt);
free(ip);
if (reply->payload.ip_pkt && reply->payload.ip_pkt->header)free(reply->payload.ip_pkt);
if (reply->payload.ip_pkt) free(reply);
return 0;
}

/**
 * @brief Converts a icmp packet into a Bytestring holding the reply recieved
 * @param icmp Pointer to the icmp packet recieved
 * @return Pointer to the reply buffer as Bytestring
 */
public Bytestr* eval_icmp(Icmp* icmp){
if (!icmp) return (Bytestr*)0;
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
return (Bytestr*)0;
break;
}
i32 size = sizeof(Raw_icmp) + icmp->size;
if (size & 1) size++;
p = (i8*)malloc(size);
if (!p) return (Bytestr*)0;
i16 t = sizeof(Raw_icmp);
memcopy(p,&raw,t);
memcopy(p+t,icmp->header,icmp->size);
i16 check = checksum(p,size); 
Raw_icmp * rawp = (Raw_icmp*)p;
rawp->checksum = check;
Bytestr* bs = init_bytestr(p,size);
return bs;
}

/**
 * @brief Calculates the checksum of a struct of size 'size'
 * @param str The packet/struct/arbitary pointer whose checksunm being calculated
 * @param size The size of the packet/struct/arbitraty pointer whose checksum to be calculated
 * @return 16 bit checksum
 */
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
return ~(sum + carry);
}

/**
 * @brief Converts a Ip packet into a Bytestring holding the reply recieved
 * @param ip Pointer to the Ip packet recieved
 * @return Pointer to the reply buffer as Bytestring
 */
public Bytestr* eval_ip(Ip* ip){
if (!ip) return (Bytestr*)0;
Raw_ip raw;
raw.version = 4;
raw.ihl = (sizeof(Raw_ip))/4;
raw.dscp = 0;
raw.ecn = 0;
raw.id = endian(ip->id);
raw.flags = 0;
raw.frag_offset= 0;
raw.ttl = 250;
raw.protocol = (ip->type == ICMP)?1:(ip->type == Raw)?0:-1;
raw.checksum = 0;
raw.srcaddr = ip->srcaddr;
raw.dstaddr = ip->dstaddr;
i16 lene = 0,lenb;
if (ip->payload.raw_pkt) {
    lene = raw.ihl * 4 + ((ip->type == ICMP) ? (sizeof(Raw_icmp) + ip->payload.ip_pkt->size) : (len(ip->payload.raw_pkt)) );
    lenb = endian16(lene);
    raw.len = lenb;
    printf("\n%d %d %d %d %d\n",raw.ihl*4,lene,lenb,len(ip->payload.raw_pkt),raw.len);
}
else lene = raw.len = raw.ihl * 4;

if (lene%2) lene++;

i8 * p = (i8*)malloc(lene);
i8* ret = p;
zero(p,lene);
memcopy(p,&raw,sizeof(Raw_ip));
p+=sizeof(Raw_ip);

if (ip->payload.raw_pkt){
    Bytestr* bs = (ip->type ==  ICMP) ? eval(ip->payload.ip_pkt):eval((i8 *)ip->payload.raw_pkt);
    if (bs) {
    copy(p,bs->data,bs->len);
    free(bs);
    }
}
Raw_ip * rawp;
rawp = (Raw_ip*)ret;
rawp->checksum = checksum(ret,lene);
printf("%d\n",lene);
Bytestr * returnme = init_bytestr(ret,lene);
show(returnme,1);
return returnme;
}

/**
 * @brief Fuinction that recives raw bytes and parses the data to IP packet
 * @param s The RawBytes
 * @return IP packet Pointer
 */
public Ip * recv_ip(i32 s){
if (!s) return (Ip *)0;
i8 buff[MAX_PACKET_SIZE];
zero((i8*)&buff,MAX_PACKET_SIZE);
Raw_ip * raw;
Raw_icmp * rawicmp;
int n = recvfrom(s,&buff,MAX_PACKET_SIZE-1,0,0,0);
if (n < 0) return (Ip*)0;
raw = (Raw_ip*)buff;
i16 id = endian(raw->id);
i16 csum = checksum(buff,((n % 2) ? ++n : n));
if (csum){fprintf(stderr,"IP Checksum Error %.04hx! Packets Comprimised!\n",raw->checksum);return (Ip*)0;}
Type kind = (raw->protocol == 1) ? ICMP:None;
if (kind != ICMP){fprintf(stderr,"Unsupported Packet Type\n");return (Ip*)0;}
Ip* ip = init_ip(kind,ipstr(raw->srcaddr),ipstr(raw->dstaddr),id);
if (!ip) return (Ip *)0;
n -= sizeof(Raw_ip);
if (!n){ip->payload.ip_pkt = (Icmp*)0;return ip;}

rawicmp = (Raw_icmp*)(buff+sizeof(Raw_ip));
Ping * ping;
Type t;
if (rawicmp->type == 8 && rawicmp->code == 0) {t = echo;}
else if (rawicmp->type == 0 && rawicmp->code == 0) {t = echo_reply;}
else {fprintf(stderr,"Unsupported Packet Type\n");return (Ip*)0;}

csum = checksum((i8*)rawicmp,(n%2)?++n:n);
if (csum){fprintf(stderr,"ICMP Checksum Error %.04hx! Packets Comprimised!\n",rawicmp->checksum);return (Ip*)0;}

n -= sizeof(Raw_icmp);
if (!n) ping = (Ping *)0;
else {ping = (Ping *)malloc(n);
if (!ping) return (Ip *)0;}
zero((i8*)ping,n);
memcopy(ping,rawicmp->header,n);
Icmp * pv = init_icmp(t,(i8*)ping,n);
if (!pv) return (Ip *)0;
ip->payload.ip_pkt = pv;

return ip;
}

/**
 * @brief Fuinction that sends the packet to the open socket 
 * @param s The Socket where we are supposed to send to 
 * @param ip Packet to be sent
 * @return returns 1 for success else failure
 */
public int send_ip(i32 s,Ip* ip){
if (!s || !ip) return 0;
Bytestr * t = eval(ip);
i8 * raw = t->data;
i16 l = t->len;
signed int ret;
struct sockaddr_in sock; 
zero((i8*)&sock,sizeof(sock));
sock.sin_family  = AF_INET;
sock.sin_addr.s_addr = (in_addr_t)ip->dstaddr;
// i32 len = sizeof(Raw_ip);
// len += (ip->payload && ip->payload->size)? sizeof(Raw_icmp) + ip->payload->size:0;
ret = sendto((int)s,raw,(int)l,0,(const struct sockaddr *)&sock,sizeof(sock));
if (ret < 0) return  0;
return 1;
}

/**
 * @brief Setup the socket properties to send and recive IP packets and adding a timer
 * @return The Socket
 */
public i32 setup_ip_sock(){
i32 one = 1;
i32 s = socket(AF_INET,SOCK_RAW,1);
if (s <= 2) return 0;
struct timeval t;
t.tv_sec = TIMEOUT;
t.tv_usec = 0;
if (setsockopt(s,SOL_IP,IP_HDRINCL,(const void *)&one,sizeof(i32)) == -1) return 0;
if (setsockopt(s,SOL_SOCKET,SO_RCVTIMEO,&t,sizeof(t)) == -1) {close(s);return 0;}
  return s;
}


public i16 iftoidx(i8 * interface){
struct ifaddrs * head,* p;
int idx = 0;
int ret = getifaddrs(&head);
if (!ret) return 0;
boolean flag = 0;

for (p = head,idx=1;p;p = p->ifa_next,idx++){
    if (strcomp(p->ifa_name, interface)){
         flag = 1;
         break;
    }
}
freeifaddrs(head);
return (!flag) ? 0 : idx;
}


/**
 * @brief Setup the socket properties to send and recive Ethernet packets and adding a timer
 * @return The Socket
 */
public i32 setup_ether_sock(i8 * interface,Mac *srcmac){
struct timeval t;
struct sockaddr_ll sock;
t.tv_sec =  TIMEOUT;
t.tv_usec = 0;
zero(&sock,sizeof(struct sockaddr_ll));
sock.sll_family = AF_PACKET;
sock.sll_protocol = htons(ETH_P_ALL); 
sock.sll_ifindex = (int)iftoidx(interface);
printf("imp=%d\n",sock.sll_ifindex);
sock.sll_halen = 6;
memcopy(&sock.sll_addr,srcmac,6);
int s = socket(AF_PACKET,SOCK_RAW,htons(ETH_P_ALL));
if (s==-1) return 0;
/*FIXME: */s = bind(s, (struct sockaddr *)&sock, sizeof(struct sockaddr_ll));
if (s < 0 ) {close(s);return 0;}
//if (setsockopt(s,SOL_IP,IP_HDRINCL,(const void *)&one,sizeof(i32)) == -1) return 0;
     setsockopt(s, SOL_SOCKET, SO_RCVTIMEO,
        &t, sizeof(struct timeval));
     setsockopt(s, SOL_SOCKET, SO_RCVTIMEO,
        &t, sizeof(struct timeval));
return s;
}


/**
 * @brief Function to show the Mac structure 
 * @param m Pointer to Mac struct being displayed
 * @param x To Choose between the seperator(0 -> 1.2.3.4, 1 -> 1:2:3:4)
 * @return void
 */
public void show_mac(Mac * m,i8 x){
if (x == 0){
for (int i = 0;i < 6;i++){
if (i && !(i & 1)){
printf(".");
}
printf("%.02X",m->addr[i]);
}
printf("\n");}
else if (x == 1){
for (int i = 0;i < 6;i++){
if (i) printf(":");
printf("%.02X",m->addr[i]);
}
printf("\n");   
}
}

/**
 * @brief Converts Mac struct to a Formatted Mac address string 
 * @param mac The pointer to Mac address struct
 * @return string 
 */
public i8* mac2strf(Mac * mac){
if (!mac) return (i8*)0;
i8 * buff = (i8*)malloc(16);
if (!buff) return (i8*)0;
i8 k = 0;
for (int i = 0 ; i < 6;i++){
i8* t = ascii2hex(mac->addr[i]);
buff[k++] = t[0];
buff[k++] = t[1];
if (k > 16) continue;
if (k % 3) buff[k++] = ':';
}
return buff;
}

/**
 * @brief Converts Mac struct to a unformatted Mac address string 
 * @param mac The pointer to Mac address struct
 * @return string 
 */

public i8* mac2str(Mac * mac){
if (!mac) return (i8*)0;
i8 * ret = (i8*)malloc(20);
if (!ret) return (i8*)0;
zero(ret,20);
snprintf((char *)ret,19,"%.03hhu%.03hhu%.03hhu%.03hhu%.03hhu%.03hhu",mac->addr[0],mac->addr[1],mac->addr[2],mac->addr[3],mac->addr[4],mac->addr[5]);
return ret;
}

/**
 * @brief convert packed mac address number to mac struct
 * @param arg packed mac address int
 * @return pointer to a mac address struct
 */
public Mac * to_mac(i64 arg){
Mac * mac = (Mac *)malloc(sizeof(Mac));
if (!mac) return (Mac*)0;
for (int i = 0 ; i < 6 ; i++) mac->addr[0] = arg & (0x00000000000000ff << i);
return mac;
}

/**
 * @brief convert string mac address number to mac struct
 * @param str String mac address int
 * @return pointer to a mac address struct
 */
public Mac* to_macs(i8* str){
if (!*str) return (Mac*)0;
Mac * mac = (Mac *)malloc(sizeof(Mac));
if (!mac) return (Mac*)0;

char delim = (freq(str,(i8)'.') == 0) ? ':' : '.';
struct s_Tok_ret *tokens= tokenise(str, delim);
if (tokens->n == 6) {
for (int i = 0 ; i < tokens->n;i++) {
mac->addr[i] = str2hex(tokens->ret[i]);
}

}
else if (tokens->n == 3) {
// 1234:2345:2345
for (int i = 0 ; i < tokens->n;i++) {
i8 * first = NULL;
strncopy(first, tokens->ret[i], 2);
mac->addr[2 * i] = str2hex(first);
mac->addr[2 * i + 1] = str2hex(tokens->ret[i]+2);
}
}else{
    free(mac);
    return 0;
}
//i8 k = 0,j = 0;
//i8 buff[3] = {0};
//for (int i = 0 ;str[i];i++){
//if (str[i] == ':' || str[i] == '.') continue;
//buff[j++] = str[i];
//if (j == 2){
//mac->addr[k++] = hex2ascii(buff);
//j = buff[0] = buff[1] = buff[2] = 0;}
//}
//if (k != 6) {return (Mac*)0;}
free(tokens);
return mac;
}

/**
 * @brief Convert an Ethernet packet into Bystestr struct
 * @param ether The ethernet packet being converted into a Bytestr
 * @return pointer to a Bytestr struct 
 */
public Bytestr* eval_ether(Ethernet * ether){
if (!ether) return (Bytestr*)0;
Raw_Ethernet *raw;
i8* ret = (i8*)malloc(sizeof(Raw_Ethernet));
if (!ret) return (Bytestr*)0;
raw = (Raw_Ethernet*)ret;
raw->dst = ether->dst;
raw->src = ether->src;
raw->ethtype = ether->protocol;

Bytestr *b1 = init_bytestr((i8*)raw,sizeof(Raw_Ethernet));
if (!ether->payload) return b1;
Bytestr * b2 = eval(ether->payload);
if (!b2) {free(b1->data);free(b1);return (Bytestr*)0;}
return concat_bs(b1,b2);
}

/**
 * @brief To concat/append two Bytestrings
 * @param b1 Bytestring 1
 * @param b2 Bytestring 2
 * @return Pointer to New Allocated Bytestring
 */
public Bytestr* concat_bs(Bytestr* b1,Bytestr* b2){
if ((!b1 && !b2) || (!b1->len && !b2->len)) return (Bytestr*)0;
else if (!b1->len) return b2;
else if (!b2->len) return b1;
else{
i8 * ret = (i8*)malloc(sizeof(b1->len+b2->len));
if (!ret) return (Bytestr*)0;
memcopy(ret,b1->data,b1->len);
memcopy(ret+b1->len,b2->data,b2->len);
Bytestr * bs = init_bytestr(ret,b1->len+b2->len);
free(b1);
free(b2);
return bs;
}
}

void freeall(void * first,...){
va_list args;
va_start(args, first);
void * ptr = first;
while (ptr){
    free(ptr);
    ptr = va_arg(args, void *);
}
va_end(args);
}

Bytestr * eval_raw(i8 * raw) {
    return init_bytestr(raw, len(raw));
}

i8 hexval(char c)
{
    if (c >= '0' && c <= '9') return c - '0';
    c = tolower(c);
    if (c >= 'a' && c <= 'f') return c - 'a' + 10;
    return 255;
}

public i8 str2hex(i8 *str)
{
    int l = len(str);
    if (l == 0 || l > 2) return 255;
    i8 high = 0;
    i8 low  = 0;
    if (l == 2) {
        high = hexval(str[0]);
        low  = hexval(str[1]);
    } else low = hexval(str[0]);
    
    if (high == 255 || low == 255) return 255;
    return (high << 4) | low;
}

i16 freq(i8* str, i8 c) {
    i16 count = 0;
    for (int i = 0; str[i]; i++) {
        if (str[i] == c) count++;
    }
    return count;
}

struct s_Tok_ret * tokenise(i8* str, char delim) {
    i16 count = freq(str, delim) + 1;
    struct s_Tok_ret *tokens = (struct s_Tok_ret*)malloc(sizeof(struct s_Tok_ret));
    if (!tokens) return NULL;
    tokens->ret = (i8**)malloc(count * sizeof(i8*));
    if (!tokens->ret) {
        free(tokens);
        return NULL;
    }
    tokens->n = count;
    
    i8 *copy = (i8*)malloc(len(str) + 1);
    if (!copy) {
        free(tokens->ret);
        free(tokens);
        return NULL;
    }
    strncopy(copy, str, len(str) + 1);
    
    i16 i = 0;
    char *token = strtok((char*)copy, &delim);
    while (token != NULL && i < count) {
        tokens->ret[i] = (i8*)malloc(strlen(token) + 1);
        if (tokens->ret[i]) {
            strncopy(tokens->ret[i], (i8*)token, strlen(token) + 1);
        }
        token = strtok(NULL, &delim);
        i++;
    }
    
    free(copy);
    return tokens;
}
```

### `Makefile`

- 414 bytes; 26 lines; SHA-256 `74e8eb1af3a70511ec8476324d6888c2d9e49aba0c4a9d292cfbc2e5e4c4fc7d`.

```text
flags=-O2 -Wall -g -Wextra -pedantic -std=c2x -I.
ldflags=
objects = Networks.o helper.o constructor.o
.PHONY: all clean cl run

all:cl clean Networks 

cl:
	clear

run: Networks
	./$<

Networks: $(objects)
	gcc $(flags) $^ -o $@ $(ldflags)

Networks.o: Networks.c Networks.h 
	gcc $(flags) -c $<
helper.o:helper.c 
	gcc $(flags) -c $<
constructor.o:constructor.c
	gcc $(flags) -c $<

clean:
	rm -rf *.o Networks

```

### `Networks.c`

- 2,850 bytes; 128 lines; SHA-256 `74e10c77153939911c541b8f9ee2942f722b13bd84582723e40b5ab1c7b42e1c`.

```c
/* Networks.c */
#include "Networks.h"
#include <bits/types/struct_timeval.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

i16 global_id;
i16 seq,id;

void init() {
if (getuid()) {fprintf(stdout,"Run with sudo");exit(-10);}
srand(getpid());
global_id = rand() % 50000;
seq = 0;
id = rand() % 50000;
}

/*
int main(int argc,char * argv[]) { 
i16 count = 5,l;
i8* dst,*mssg;
if (argc < 2) {usage_ip(argv[0]);return -1;}
else if (argc == 2) {
if (strcomp(argv[1],"-h")==0 || strcomp(argv[1],"-help")==0 ){usage_ip(argv[0]);return -1;}
dst = (i8*)argv[1];
mssg = (i8*)"Hello";
l = 5;
}
else if (argc == 3){
dst = (i8*)argv[1];
mssg = (i8*)argv[2];
l = len(mssg);
}
else if (argc == 4){
dst = (i8*)argv[1];
mssg = (i8*)argv[2];
l = stoi((i8*)argv[3]);
}
else {usage_ip(argv[0]);return -1;}
printf("Sending 5 packets of %d bytes ICMP echoes to %s | Timeout = %ds\n",l,dst,TIMEOUT);
i8 c = 0;
if (l > 225){printf("Mssg To Big!!\n");return -2;}
for (int i = 0 ; i < count; i++){
i8 ret = sendping(SRC_ADDR,dst,mssg,l);
if (!ret) {printf("!");c++;}
else printf(".%d",ret);
fflush(stdout);
}
if (!c) {fprintf(stderr,"\nError!\n");return -3;}
printf("\nSuccess Rate (%d/%d) : %.02f %%\n",c,seq,(float)(c/5) * 100);
return 0; 
}
*/

boolean ping(char * message,char * src,char * dst,int npackets,int mssg_len){
if (!mssg_len) {
mssg_len = len(message);
if (!mssg_len) {return false;}
}
if (!npackets) {
    npackets = 5;
}
if (!src || !dst || !*src || !*dst) {return false;}
i8 c = 0;
for (int i = 0 ; i < npackets; i++){
i8 ret = sendping(SRC_ADDR,dst,message,mssg_len);
if (!ret) {printf("!");c++;}
else printf(".%d",ret);
fflush(stdout);
}
if (!c) {fprintf(stderr,"\nError!\n");return -3;}
printf("\nSuccess Rate (%d/%d) : %.02f %%\n",c,seq,(float)((float)c/5.0) * 100);
return true;
}




int main(int argc,char * argv[]){
init();
if (argc < 7) {
    usage_ether((i8 *)argv[0]);
    return -1;
}
// "Usage : %s <SRC_MAC> <DST_MAC> <SRC_IP> <DST_IP> <MSSG> <MSSG_LEN>
i8 * interface = (i8 *)argv[1];
if (!interface) return -9;
Mac * src = mkmac((i8*)argv[2]),* dst = mkmac((i8*)argv[3]);
if (!src || !dst) return -2;
char * ip_src = argv[4],* ip_dst = argv[5];
if (!ip_src || !ip_dst) return -3;
char * mssg = argv[6];
i16 mssg_len = len(mssg);
if (argc > 6) mssg_len = stoi(argv[7]);
if (!mssg_len) return -4;
i32 sock = setup_ether_sock(interface,src);
printf("bye\n");
if (!sock) return -5;
int id = 0;
printf("bye\n");
Ethernet * ether = init_ether(src,dst,e_IP);
if (!ether) return -6;
Ip * ip = init_ip(Raw, (i8 *)ip_src, (i8 *)ip_dst, id);
if (!ip) return -7;
id++;
ether->payload = ip;
ether->payload->payload.raw_pkt = (i8* )mssg;
printf("hello\n");

// No issues in ethernet struct atleast
i8 ret = _sendether(sock, ether);
printf("Ok = %d\n",ret);

seq++;


close(sock);
FREE(ip,src,dst,ether);
return 0;
}






```

### `Networks.h`

- 4,445 bytes; 222 lines; SHA-256 `7fbb840dd793981d7f9744ec4d6343173bba7540169347b4ed23d863819fcb11`.

```c
/* Networks.h */
/*Includes*/
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/time.h>
#include <sys/socket.h>
#include <ifaddrs.h>
#include <sys/types.h>
#include <stdbool.h>
#include <stdarg.h>
/*Includes*/

/* Typedefinations */
typedef unsigned char i8;
typedef unsigned short i16;
typedef unsigned int i32;
typedef unsigned long i64;
/* Typedefinations */

/* MACROS */
#define public __attribute__((visibility("default")))
#define private static
#define packed __attribute__((packed))
#define internal __attribute__((visibility("hidden")))
#define SRC
#define show(x,y) _Generic((x),\
Icmp*: show_icmp,        \
Ip*:   show_ip,         \
Mac*:show_mac,           \
Ethernet*:show_ether,   \
Bytestr*:show_bs \
)((x),(y))
#define eval(x) _Generic((x),\
Ip*:eval_ip,\
Icmp*:eval_icmp,\
Ethernet*:eval_ether,\
i8 *:eval_raw\
)(x)
#define mkmac(x) _Generic((x),\
i64: to_mac,\
i8*: to_macs \
)(x)
#define FREE(...) freeall(__VA_ARGS__,NULL)
//#define usage(x) _usage((i8*)x)
#define MAX_PACKET_SIZE 2048
#define SRC_ADDR "0.0.0.0"
#define SRC_MAC "00:00:00:00:00:00"
#define TIMEOUT (1)
#define sendping(src,dst,mssg,len) _sendping((i8*)src,(i8*)dst,(i8*)mssg,(i16)len)
#define sendether () _sendether()

/* stdoslib replacement macros */
#define strcomp strcmp
#define len strlen
#define stoi atoi
#define zero(ptr,size) memset(ptr,0,size)
#define memcopy(dest,src,size) memcpy(dest,src,size)
#define copy(dest,src,size) memcpy(dest,src,size)
#define strncopy(dest,src,size) strncpy(dest,src,size)
#define endian(x) ntohs(x)
#define endian16(x) htons(x)
#define boolean bool
#define true 1
#define false 0
/* MACROS */

/* Definations */
enum e_t{unset,e_IP = 0x0800,e_ARP=0x0806}packed;
typedef enum e_t EtherType;

enum public e_type{
None,
echo,
echo_reply,
ICMP,
TCP,
UDP,
Raw
};

typedef enum e_type Type;

struct s_rawicmp{   // 5 bytes
    i8 type;
    i8 code;
    i16 checksum;
    i8 header[];
} packed;
typedef struct s_rawicmp Raw_icmp;

struct s_icmp{
Type type:3;
i16 size;
i8 *header;
}packed;

typedef struct s_icmp Icmp;

union layer{
    Icmp * ip_pkt;
    i8 * raw_pkt;
};
typedef union layer Layer;

struct s_ip{
i32 srcaddr;
i32 dstaddr; 
i16 id;
Type type:3;
Layer payload;
}packed;




typedef struct s_ip Ip;

struct s_raw_ip{    // 20 Bytes
i8 ihl:4;
i8 version:4;
i8 dscp:6;
i8 ecn:2;
i16 len;
i16 id;
i8 flags:3;
i16 frag_offset:13;
i8 ttl;
i8 protocol;
i16 checksum;
i32 srcaddr;
i32 dstaddr;
i8 options[];
}packed;

struct s_ping {
i16 id;
i16 seq;
i8 data[];
}packed;
typedef struct s_ping Ping;

typedef struct s_raw_ip Raw_ip;

struct s_mac{
i8 addr[6];
} packed;

typedef struct s_mac Mac;

struct s_ether{
EtherType protocol;
Mac src,dst;
Ip* payload;
}packed;
typedef struct s_ether Ethernet;

struct s_ether_raw{
Mac dst,src;
i16 ethtype;
}packed;
typedef struct s_ether_raw Raw_Ethernet;

struct s_bytestr{
i16 len;
i8 *data;
} packed;

typedef struct s_bytestr Bytestr;

struct s_Tok_ret {
    i8 **ret;
    i16 n;
};

/* Function Signatures */
int main(int,char**);
public Bytestr * eval_icmp(Icmp*);
public void show_icmp(Icmp*,i8); 
public void helper_ip_icmp(Icmp*,i8); 
public void print_hex(void *,i32);
public i16 checksum(i8*,i16);
public i32 ipaddr(i8*);
public void show_ip(Ip*,i8);
public i8* ipstr(i32);
public Bytestr * eval_ip(Ip*);
public int send_ip(i32,Ip*);
public Ip * recv_ip(i32);
public i32 setup_ip_sock();
public i8 hex2ascii(i8*);
public i8* ascii2hex(i8);
public void show_mac(Mac *,i8);
public Mac* to_macs(i8*);
public Mac* to_mac(i64);
public i8* mac2strf(Mac *);
public i8* mac2str(Mac *);
public void show_ether(Ethernet*,i8);
public Bytestr* eval_ether(Ethernet *);
public i8 _sendping(i8*,i8*,i8*,i16);
public void usage_ip(i8* );
public void usage_ether(i8* );
public void show_bs(Bytestr*,i8);
public i32 setup_ether_sock(i8 *,Mac*);
public Icmp * init_icmp(Type,i8*,i16);
public Ip * init_ip(Type,i8*,i8*,i16);
public i32 ipaddr(i8* );
public Ping * init_ping(i8*,i16,i16,i16);
public Ethernet * init_ether(Mac*,Mac*,EtherType);
public Bytestr* init_bytestr(i8*,i16);
public i32 ipaddr(i8* );
public Bytestr* concat_bs(Bytestr*,Bytestr*);
public void freeall(void *,...);
public int _sendether(i32,Ethernet * );
public Bytestr * eval_raw(i8 *);
public i8 str2hex(i8 * );
public i16 iftoidx(i8 *);
i8 hexval(char c);
i16 freq(i8*, i8);
struct s_Tok_ret * tokenise(i8*, char);
/* Function Signatures */
```

### `README.md`

- 9,622 bytes; 371 lines; SHA-256 `a0ccab9ef06797be854f3f850be20072f463886c08d5f943b46f56ed5f9def70`.

````md
# Network Library

A low-level C networking library for constructing, sending, and receiving network packets at the Ethernet, IP, and ICMP layers.

## Overview

This library provides a comprehensive set of tools for network packet manipulation, including:
- ICMP echo request/reply (ping) functionality
- IP packet construction and parsing
- Ethernet frame creation and transmission
- MAC address manipulation and conversion
- Raw socket operations for Linux systems

## Why This Library

This library is designed for educational purposes and low-level network programming tasks where you need:
- Full control over packet headers at multiple network layers
- Understanding of network protocol internals
- Custom packet crafting for network testing and analysis
- Learning about network stack implementation details

## Dependencies

### System Requirements
- Linux operating system (uses Linux-specific socket headers)
- GCC compiler with C2x support
- Root/sudo privileges (required for raw socket operations)

### Build Dependencies
- Standard C library (libc)
- Linux kernel headers:
  - `arpa/inet.h` - Network address conversion
  - `sys/socket.h` - Socket API
  - `sys/types.h` - System data types
  - `ifaddrs.h` - Interface address operations
  - `linux/if_ether.h` - Ethernet protocol definitions
  - `linux/if_packet.h` - Packet socket operations
  - `net/ethernet.h` - Ethernet header structures

## Installation

### Clone or Download
```bash
cd /path/to/Network
```

### Build
```bash
make
```

This will compile the source files and create the `Networks` executable.

### Clean Build Artifacts
```bash
make clean
```

## Usage

### Running the Ethernet Frame Sender

The main program sends custom Ethernet frames with IP payloads:

```bash
sudo ./Networks <INTERFACE> <SRC_MAC> <DST_MAC> <SRC_IP> <DST_IP> <MSSG> <MSSG_LEN>
```

#### Parameters:
- `INTERFACE` - Network interface name (e.g., `eth0`, `wlan0`)
- `SRC_MAC` - Source MAC address (format: `AA:BB:CC:DD:EE:FF` or `AABB.CCDD.EEFF`)
- `DST_MAC` - Destination MAC address
- `SRC_IP` - Source IP address (format: `192.168.1.1`)
- `DST_IP` - Destination IP address
- `MSSG` - Message payload to send
- `MSSG_LEN` - Length of message (optional, defaults to message length)

#### Example:
```bash
sudo ./Networks eth0 00:11:22:33:44:55 66:77:88:99:AA:BB 192.168.1.100 192.168.1.1 "Hello" 5
```

### Using as a Library

Include the header in your C program:
```c
#include "Networks.h"
```

Compile with the object files:
```bash
gcc -o your_program your_program.c Networks.o helper.o constructor.o
```

## API Reference

### Core Data Structures

#### IP Packet
```c
typedef struct s_ip {
    i32 srcaddr;      // Source IP address (packed)
    i32 dstaddr;      // Destination IP address (packed)
    i16 id;           // Packet ID
    Type type:3;      // Protocol type (ICMP, TCP, UDP, Raw)
    Layer payload;    // Payload data
} Ip;
```

#### ICMP Packet
```c
typedef struct s_icmp {
    Type type:3;      // ICMP type (echo, echo_reply)
    i16 size;         // Payload size
    i8 *header;       // ICMP header data
} Icmp;
```

#### Ethernet Frame
```c
typedef struct s_ether {
    EtherType protocol; // Ethernet type (IP, ARP)
    Mac src, dst;       // Source and destination MAC addresses
    Ip* payload;        // IP payload
} Ethernet;
```

#### MAC Address
```c
typedef struct s_mac {
    i8 addr[6];        // 6-byte MAC address
} Mac;
```

### Key Functions

#### IP Operations
- `Ip *init_ip(Type type, i8 *src, i8 *dst, i16 id)` - Create IP packet
- `Bytestr *eval_ip(Ip *ip)` - Serialize IP packet to bytes
- `void show_ip(Ip *ip, i8 flag)` - Display IP packet information
- `i32 ipaddr(i8 *ipstr)` - Convert IP string to packed integer
- `i8 *ipstr(i32 addr)` - Convert packed integer to IP string

#### ICMP Operations
- `Icmp *init_icmp(Type type, i8 *data, i16 size)` - Create ICMP packet
- `Bytestr *eval_icmp(Icmp *icmp)` - Serialize ICMP packet to bytes
- `void show_icmp(Icmp *icmp, i8 flag)` - Display ICMP packet information
- `i8 _sendping(i8 *src, i8 *dst, i8 *mssg, i16 len)` - Send ICMP echo request

#### Ethernet Operations
- `Ethernet *init_ether(Mac *src, Mac *dst, EtherType type)` - Create Ethernet frame
- `Bytestr *eval_ether(Ethernet *ether)` - Serialize Ethernet frame to bytes
- `void show_ether(Ethernet *pkt, i8 flag)` - Display Ethernet frame information
- `i32 setup_ether_sock(i8 *interface, Mac *srcmac)` - Setup Ethernet socket
- `int _sendether(i32 sock, Ethernet *eth)` - Send Ethernet frame

#### MAC Address Operations
- `Mac *to_macs(i8 *str)` - Convert MAC string to Mac struct
- `Mac *to_mac(i64 arg)` - Convert packed integer to Mac struct
- `i8 *mac2str(Mac *mac)` - Convert Mac struct to string
- `i8 *mac2strf(Mac *mac)` - Convert Mac struct to formatted string
- `void show_mac(Mac *m, i8 x)` - Display MAC address

#### Utility Functions
- `i16 checksum(i8 *str, i16 size)` - Calculate internet checksum
- `void print_hex(void *ptr, i32 n)` - Print hex dump of memory
- `void freeall(void *first, ...)` - Free multiple pointers
- `i16 iftoidx(i8 *interface)` - Get interface index from name

## Examples

### Sending a Ping (ICMP Echo Request)

```c
#include "Networks.h"

int main() {
    init(); // Initialize with sudo check
    
    char *src = "192.168.1.100";
    char *dst = "8.8.8.8";
    char *message = "Hello";
    int len = 5;
    
    i8 result = sendping(src, dst, message, len);
    if (result == 0) {
        printf("Ping successful\n");
    } else {
        printf("Ping failed with error %d\n", result);
    }
    
    return 0;
}
```

### Creating and Sending an IP Packet

```c
#include "Networks.h"

int main() {
    init();
    
    // Create IP packet
    Ip *ip = init_ip(ICMP, "192.168.1.100", "8.8.8.8", 0);
    if (!ip) {
        fprintf(stderr, "Failed to create IP packet\n");
        return -1;
    }
    
    // Create ICMP payload
    char data[] = "Hello";
    Icmp *icmp = init_icmp(echo, data, sizeof(data));
    if (!icmp) {
        free(ip);
        return -1;
    }
    
    ip->payload.ip_pkt = icmp;
    
    // Setup socket and send
    i32 sock = setup_ip_sock();
    if (!sock) {
        FREE(ip, icmp);
        return -1;
    }
    
    int result = send_ip(sock, ip);
    printf("Send result: %d\n", result);
    
    close(sock);
    FREE(ip, icmp);
    return 0;
}
```

### Creating an Ethernet Frame

```c
#include "Networks.h"

int main() {
    init();
    
    // Create MAC addresses
    Mac *src = to_macs("00:11:22:33:44:55");
    Mac *dst = to_macs("AA:BB:CC:DD:EE:FF");
    
    // Create Ethernet frame
    Ethernet *ether = init_ether(src, dst, e_IP);
    if (!ether) {
        FREE(src, dst);
        return -1;
    }
    
    // Create IP payload
    Ip *ip = init_ip(Raw, "192.168.1.100", "192.168.1.1", 0);
    if (!ip) {
        FREE(src, dst, ether);
        return -1;
    }
    
    ether->payload = ip;
    
    // Setup socket and send
    i32 sock = setup_ether_sock("eth0", src);
    if (!sock) {
        FREE(src, dst, ether, ip);
        return -1;
    }
    
    int result = _sendether(sock, ether);
    printf("Send result: %d\n", result);
    
    close(sock);
    FREE(src, dst, ether, ip);
    return 0;
}
```

## Architecture

### File Structure
- `Networks.h` - Header file with type definitions, macros, and function declarations
- `Networks.c` - Main program and initialization
- `constructor.c` - Constructor functions for data structures
- `helper.c` - Helper functions for packet manipulation and conversion
- `Makefile` - Build configuration

### Layer Architecture
```
Application Layer
       ↓
Ethernet Layer (init_ether, eval_ether, show_ether)
       ↓
IP Layer (init_ip, eval_ip, show_ip)
       ↓
ICMP Layer (init_icmp, eval_icmp, show_icmp)
       ↓
Raw Socket Layer (setup_ip_sock, setup_ether_sock)
```

## Important Notes

### Privileges
This library requires root/sudo privileges because:
- Raw socket creation requires CAP_NET_RAW capability
- Packet header manipulation needs elevated permissions
- Network interface operations need admin access

Always run with sudo:
```bash
sudo ./Networks <arguments>
```

### Platform Limitations
- Linux-specific (uses Linux socket headers)
- Requires C2x compatible compiler
- Not portable to Windows or macOS without significant modifications

### Error Handling
Functions return NULL or 0 on failure. Always check return values:
```c
Ip *ip = init_ip(...);
if (!ip) {
    // Handle error
}
```

## Troubleshooting

### "Run with sudo" Error
The library checks for root privileges. Run with sudo:
```bash
sudo ./Networks <arguments>
```

### Socket Creation Failed
- Ensure you're running as root
- Check that the network interface exists: `ip link show`
- Verify firewall rules aren't blocking raw sockets

### Interface Not Found
- List available interfaces: `ip link show` or `ifconfig`
- Use the correct interface name (e.g., `eth0`, `wlan0`, `ens33`)

### MAC Address Format
Supported formats:
- Colon-separated: `AA:BB:CC:DD:EE:FF`
- Dot-separated: `AABB.CCDD.EEFF`

## License

This is an educational project. Use responsibly and in accordance with your local laws and network policies.

## Contributing

This is a learning project. Feel free to:
- Fix bugs
- Add new protocol support
- Improve documentation
- Enhance error handling

## Safety Warning

This library operates at the network layer and can:
- Send arbitrary network packets
- Potentially bypass network security measures
- Be used for network reconnaissance

Use only on networks you own or have explicit permission to test. Misuse may be illegal in your jurisdiction.
````

### `temp`

- 1,081 bytes; 41 lines; SHA-256 `3f1df575b3421bb10d4e83a42a42958e0647c04e815f22e9478e1bbddf48c832`.

```text
    lengthle = 0;
    if (pkt->payload.rawpkt) {
        lengthle = (rawpkt.ihl*4)
            + (pkt->kind == L4icmp) ?
                    sizeof(struct s_rawicmp)
                    + pkt->payload.icmppkt->size :
                stringlen($1 pkt->payload.rawpkt);
        lengthbe = endian16(lengthle);
        rawpkt.length = lengthbe;
    }
    else
        lengthle = rawpkt.length = (rawpkt.ihl*4);

    if (lengthle%2)
        lengthle++;
    
    size = sizeof(struct s_rawip);
    p = $1 malloc($i lengthle);
    ret = p;
    zero(p, lengthle);
    copy(p, $1 &rawpkt, size);
    p += size;

    if (pkt->payload.rawpkt) {
        // size = (sizeof(struct s_rawicmp) +
        //     pkt->payload->size);
        bs = (pkt->kind == L4icmp) ?
                eval(pkt->payload.icmppkt) :
            eval(pkt->payload.rawpkt);
        if (bs) {
            copy(p, bs->data, bs->size);
            free(bs);
        }
    }

    check = checksum(ret, lengthle);
    rawptr = (struct s_rawip *)ret;
    rawptr->checksum = check;

    return mkbytestring(ret, lengthle);
}
```
