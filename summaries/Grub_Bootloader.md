# Grub_Bootloader — Project context archive

> Generated 2026-12-18 from `Projects/Grub_Bootloader`. Complete included text files are embedded below.

## Project metadata

- Name: `Grub_Bootloader`
- Greek sin: alpha
- Era: I — The Primordial Sins
- Sin: Alpha
- Subtitle: An educational 16-bit x86 boot-sector experiment exploring MBR layout, BIOS calls, and partition handoff.
- Description: Grub_Bootloader assembles a 512-byte MBR-shaped image with a boot signature, a reserved 64-byte partition-table region, and 16-bit startup code.
- GitHub repository: https://github.com/IhitplayzYT/Grub_Bootloader
- Technology stack: NASM, 16-bit x86, BIOS, MBR, GNU binutils, Make, QEMU
- Source directory: `Projects/Grub_Bootloader/`
- Included readable files: 6 (10,074 bytes)
- Excluded paths/assets: 4 (8,120 bytes)

## Directory and file inventory

```text
Grub_Bootloader/
  bootloader [excluded; 512 bytes]
  bootloader.asm
  bootloader.elf [excluded; 4,984 bytes]
  bootloader.h
  bootloader.ld
  bootloader.o [excluded; 2,112 bytes]
  disk [excluded; 512 bytes]
  Makefile
  ptable
  README.md
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 39,758 bytes across files.

## Dependency and build files

- `Makefile`

## README documentation and usage

### `README.md`

# Grub Bootloader

A minimal x86 bootloader written in assembly language that demonstrates the fundamentals of boot process, partition table parsing, and disk I/O operations.

## Description

Grub Bootloader is a 512-byte Master Boot Record (MBR) bootloader written in NASM assembly. It implements the essential functionality required to boot a computer system, including:

- **Boot signature validation** - Contains the standard 0xAA55 signature at the end of the sector
- **Partition table support** - Parses MBR partition table to find bootable partitions
- **Self-relocation** - Can relocate itself from 0x7C00 to 0x7800 for proper operation
- **Disk I/O operations** - Uses BIOS INT 0x13 interrupts to read disk sectors
- **Text output** - Provides a print function for displaying status messages
- **CHS addressing** - Converts partition information to Cylinder-Head-Sector format for disk access

The bootloader is designed to be educational, showing how modern operating systems start from the most basic level.

## Requirements
- **NASM** (Netwide Assembler) - for assembling the bootloader code
- **LD** (GNU Linker) - for linking the object files
- **QEMU** (optional) - for testing the bootloader in a virtual machine
- **Make** - for building the project

### Installation

On Debian/Ubuntu:
```bash
sudo apt-get install nasm binutils qemu-system-x86 make
```

On Fedora/RHEL:
```bash
sudo dnf install nasm binutils qemu-system-x86 make
```

On macOS:
```bash
brew install nasm qemu
```

## Usage

### Building the Bootloader

The project uses a Makefile for easy building:

```bash
# Clean previous builds and create the bootloader
make

# Or clean only
make clean
```

This will:
1. Assemble `bootloader.asm` to `bootloader.o`
2. Link using the custom linker script `bootloader.ld` to create `bootloader.elf`
3. Convert to raw binary format with `objcopy`
4. Pad to exactly 512 bytes (standard MBR size)
5. Output the final `bootloader` binary

### Testing with QEMU

To test the bootloader in a virtual machine:

```bash
make qemu
```

This launches QEMU with:
- `-nographic`: No graphical output (uses serial console)
- `-hda bootloader`: Uses the bootloader as a hard disk image
- `-m 512`: 512MB of RAM

### Manual QEMU Command

If you prefer to run QEMU manually:

```bash
qemu-system-i386 -nographic -hda bootloader -m 512
```

## Project Structure

```
Grub_Bootloader/
├── bootloader.asm    # Main bootloader assembly code
├── bootloader.h      # Partition structure definitions
├── bootloader.ld     # Custom linker script for memory layout
├── Makefile          # Build automation
└── README.md         # This file
```

### File Descriptions

- **bootloader.asm**: The main bootloader code containing:
  - Entry point at `_start`
  - Print function for text output
  - Relocation logic
  - Partition table parsing (`getCHS`)
  - Disk read function (`diskread`)
  - Error handling

- **bootloader.h**: Defines the partition structure with fields for:
  - Bootable attribute
  - Starting CHS address
  - Partition type
  - Ending CHS address
  - LBA address
  - Number of sectors

- **bootloader.ld**: Linker script that defines memory regions:
  - Bootloader code at 0x7C00 (440 bytes)
  - Partition table at 0x7DBE (64 bytes)
  - Boot signature at 0x7DFE (2 bytes)

## How It Works

### Boot Process

1. **BIOS loads bootloader**: When the computer starts, BIOS reads the first sector (512 bytes) from the boot disk into memory at address 0x7C00

2. **Bootloader execution**: The bootloader begins execution at `_start`:
   - Sets up stack and segment registers
   - Checks if running from original load address (0x80 in DL register)
   - If at original address, relocates to 0x7800
   - After relocation, displays success message

3. **Partition detection**: The bootloader:
   - Waits for a key press
   - Scans the partition table for bootable partitions (attribute 0x80)
   - Extracts CHS (Cylinder-Head-Sector) information from the partition entry

4. **Disk read**: Uses BIOS INT 0x13 to read the boot sector from the partition

5. **Handoff**: Jumps to the loaded code at 0x7C00 to continue the boot process

### Memory Layout

```
0x7C00 - 0x7DB7: Bootloader code (440 bytes)
0x7DB8 - 0x7DBD: Reserved (6 bytes)
0x7DBE - 0x7DFD: Partition table (64 bytes, 4 entries × 16 bytes)
0x7DFE - 0x7DFF: Boot signature (0xAA55)
```

## Examples

### Example 1: Building from scratch

```bash
# Clone or navigate to the project directory
cd Grub_Bootloader

# Build the bootloader
make

# Verify the binary is exactly 512 bytes
ls -l bootloader
# Output should show: -rwxr-xr-x 1 user user 512 bootloader
```

### Example 2: Testing in QEMU with graphical output

```bash
# Run with graphical window instead of serial console
qemu-system-i386 -hda bootloader -m 512
```

### Example 3: Examining the binary

```bash
# View the raw binary in hex
xxd bootloader | head -n 32

# Check for the boot signature at the end
xxd bootloader | tail -n 2
# Should show: 00001f0: ... aa55
```

### Example 4: Manual assembly (without Makefile)

```bash
# Assemble
nasm -f elf bootloader.asm -o bootloader.o

# Link
ld -T bootloader.ld -m elf_i386 bootloader.o -o bootloader.elf

# Convert to binary
objcopy -I elf32-i386 -O binary bootloader.elf bootloader.bin

# Pad to 512 bytes
truncate -s %512 bootloader.bin

# Rename
mv bootloader.bin bootloader
```

### Partition Table Format

Each partition entry is 16 bytes:
- Byte 0: Bootable flag (0x80 = bootable, 0x00 = non-bootable)
- Bytes 1-3: Starting CHS address
- Byte 4: Partition type
- Bytes 5-7: Ending CHS address
- Bytes 8-11: Starting LBA
- Bytes 12-15: Total sectors

## Limitations

- Only supports MBR partition scheme (not GPT)
- Uses CHS addressing (legacy, not LBA)
- No filesystem support (reads raw sectors)
- No multiboot protocol support
- Fixed memory layout
- No advanced features like menu system or timeout

## Contributing

This is an educational project. Suggestions and improvements are welcome, especially those that help demonstrate bootloader concepts more clearly.

## Author

Created as an educational project to understand low-level system programming and boot process fundamentals.

## Excluded files and assets

Credential files, generated/cache/dependency directories, dependency lockfiles, bulk logs/results, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `bootloader` — binary or non-UTF-8 asset; 512 bytes
- `bootloader.elf` — binary or non-UTF-8 asset; 4,984 bytes
- `bootloader.o` — binary or non-UTF-8 asset; 2,112 bytes
- `disk` — binary or non-UTF-8 asset; 512 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

No declarations matched the language patterns used for indexing.

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `bootloader.asm`

- 2,503 bytes; 171 lines; SHA-256 `a8eaa6f1f5b33854a72d71733c526083e3495a86e59b7038853cf4a7b6875ccd`.

```asm
; 512 Bytes
; 0x7c00 

%include "bootloader.h"
bits 16
global _start

section .bootloader
_start:
    stack:
    jmp main

err1:
    db "No bootable partitions",0x0a,0x0d,0x00
msg1:
    db "Relocating bootloader...",0x0a,0x0d,0x00
msg2:
    db "Relocation of Bootloader successful,Press any key to iterate over available partition",0x0a,0x0d,0x00

print:
    push bp
    mov bp,sp
    mov si,[bp+4]
    cmp dl,0x80
    je .offset
    jmp .nooffset
    .offset:
        add si,0x0400
    .nooffset:
        mov ax,0x0e00
        xor bx,bx

    .loop:
        lodsb
        or al,al 
        jz .end
        int 0x10
        jmp .loop
    .end:
        mov sp,bp
        pop bp
        ret

main:
    cli
    mov ax,cs
    mov ss,ax
    mov ds,ax
    mov es,ax
    mov ax,stack
    sub ax,0x02
    mov sp,ax
    sti 
    cmp byte dl,0x80
    je relocation
    jmp success 
        
relocation:
    mov ax,msg1
    push ax
    call print
    sub sp,0x02

    mov di,0x7800
    mov si,0x7c00
    mov cx,0x0200
    rep movsb
     
    mov byte dl,0x90
    jmp 0:0x7800
    jmp halt

success:
    mov ax,msg2
    push ax
    call print
    sub sp,0x02
    xor ax,ax
    int 0x16
    call getCHS
    jc .err
    call diskread
    jc .err
    jmp 0:0x7c00
    jmp halt 

    .err:
        mov ax,err1
        push ax
        call print
        sub sp,0x02
        jmp halt
        nop

diskread:
    push bp
    mov bp,sp
    mov ax,0x0201
    mov bx,0x7c00
    clc
    int 0x13
    mov sp,bp
    pop bp
    ret

getCHS:
    push bp
    mov bp,sp
    mov bx,partition
    xor ax,ax
    mov cx,0x04
    .loop1:
    mov byte al,[bx]
    and al,0x80
    cmp al,0x80
    je .chs
    dec cx
    jz .err
    add bx,0x10
    jmp .loop1 

    .err:
        stc
        mov sp,bp
        pop bp
        ret


    .chs:
        add bx,[partition.start]
        xor cx,cx
        mov byte ch,[bx]
        inc bx
        mov byte dh,[bx]
        inc bx
        mov byte cl,[bx]
        mov sp,bp
        pop bp
        clc
        ret



halt:
    hlt
    .loop:
    nop 
    jmp .loop


section .ptable
    first:
         istruc partition
            at partition, times 16 db 0x01
        iend
    second:
         istruc partition
            at partition, times 16 db 0x02
        iend
    third:
         istruc partition
            at partition, times 16 db 0x03
        iend
    fourth:
         istruc partition
            at partition, times 16 db 0x04
        iend

section .signature
    signature dw 0xaa55

```

### `bootloader.h`

- 173 bytes; 11 lines; SHA-256 `5ce70607a4c66538e4465b0f1ca24d35e9cce2f29590735ff70de2402111bac2`.

```c
; Bootloader.h
bits 16

struc partition
    .attrib resb 0x01
    .start resb 0x03
    .type resb 0x01
    .last resb 0x03
    .lba resd 0x01
    .nsector resd 0x01
endstruc
```

### `bootloader.ld`

- 388 bytes; 19 lines; SHA-256 `f39692140f038a9178ef0c4dca80bf945816283e947cf07a93dfd955ab2284f4`.

```ld
OUTPUT_FORMAT(elf32-i386)

MEMORY{
    bootloader (rxai) : ORIGIN = 0x7c00, LENGTH = 0x1B8
    ptable (rai) : ORIGIN = 0x7dbe, LENGTH = 0x40
    signature (rai) : ORIGIN = 0x7dfe, LENGTH = 0x02
}

SECTIONS{
    bootloader : {
        *(.bootloader)
        } > bootloader
    ptable : {
        *(.ptable)
        } > ptable
    signature : {
        *(.signature)
        } > signature
}
```

### `Makefile`

- 501 bytes; 29 lines; SHA-256 `1d42798197f6f3701564c0f77f30e68f4ea87185ecd74e5eb53f17da7110a9dd`.

```text
exec := bootloader
obj :=
ldflags := -T bootloader.ld -m elf_i386
flags := -f elf 
.PHONY: clean qemu

all:clean bootloader

bootloader: bootloader.elf
	objcopy -I elf32-i386 -O binary $^ bootloader.bin
	truncate -s %512 bootloader.bin
	mv bootloader.bin $@

bootloader.elf: bootloader.o
	ld $(ldflags) $^ -o $@
	chmod 755 bootloader.elf


bootloader.o: bootloader.asm
	nasm $(flags) $^ -o $@

qemu:bootloader
	qemu-system-i386 -nographic -hda $^ -m 512 


clean:
	rm -rf *.o *.elf *.bin bootloader


```

### `ptable`

- 301 bytes; 13 lines; SHA-256 `7946d40e5cf71de36db9f1851a33585cee38a31abb9978982b5d7057069b32cb`.

```text
#!/bin/bash


if ! [ -e ./disk ]; then
    >&2 echo "./disk: Not Found.Run sudo dd if=/dev/[sda/nvmeon1p1] of=disk bs=512 count=1"
    exit 1
fi

rm -rf ./temp1 ./temp2 2> /dev/null
dd if=bootloader of=temp1 bs=1 count=$((0x1be))
dd if=disk of=temp2 bs=1 skip=$((0x1be))
cat temp1 temp2 > bootloader

```

### `README.md`

- 6,208 bytes; 225 lines; SHA-256 `a9a034e895ddfa74e6d1810883e3e54fa8b1f770779224375fd399f1845b06fa`.

````md
# Grub Bootloader

A minimal x86 bootloader written in assembly language that demonstrates the fundamentals of boot process, partition table parsing, and disk I/O operations.

## Description

Grub Bootloader is a 512-byte Master Boot Record (MBR) bootloader written in NASM assembly. It implements the essential functionality required to boot a computer system, including:

- **Boot signature validation** - Contains the standard 0xAA55 signature at the end of the sector
- **Partition table support** - Parses MBR partition table to find bootable partitions
- **Self-relocation** - Can relocate itself from 0x7C00 to 0x7800 for proper operation
- **Disk I/O operations** - Uses BIOS INT 0x13 interrupts to read disk sectors
- **Text output** - Provides a print function for displaying status messages
- **CHS addressing** - Converts partition information to Cylinder-Head-Sector format for disk access

The bootloader is designed to be educational, showing how modern operating systems start from the most basic level.

## Requirements
- **NASM** (Netwide Assembler) - for assembling the bootloader code
- **LD** (GNU Linker) - for linking the object files
- **QEMU** (optional) - for testing the bootloader in a virtual machine
- **Make** - for building the project

### Installation

On Debian/Ubuntu:
```bash
sudo apt-get install nasm binutils qemu-system-x86 make
```

On Fedora/RHEL:
```bash
sudo dnf install nasm binutils qemu-system-x86 make
```

On macOS:
```bash
brew install nasm qemu
```

## Usage

### Building the Bootloader

The project uses a Makefile for easy building:

```bash
# Clean previous builds and create the bootloader
make

# Or clean only
make clean
```

This will:
1. Assemble `bootloader.asm` to `bootloader.o`
2. Link using the custom linker script `bootloader.ld` to create `bootloader.elf`
3. Convert to raw binary format with `objcopy`
4. Pad to exactly 512 bytes (standard MBR size)
5. Output the final `bootloader` binary

### Testing with QEMU

To test the bootloader in a virtual machine:

```bash
make qemu
```

This launches QEMU with:
- `-nographic`: No graphical output (uses serial console)
- `-hda bootloader`: Uses the bootloader as a hard disk image
- `-m 512`: 512MB of RAM

### Manual QEMU Command

If you prefer to run QEMU manually:

```bash
qemu-system-i386 -nographic -hda bootloader -m 512
```

## Project Structure

```
Grub_Bootloader/
├── bootloader.asm    # Main bootloader assembly code
├── bootloader.h      # Partition structure definitions
├── bootloader.ld     # Custom linker script for memory layout
├── Makefile          # Build automation
└── README.md         # This file
```

### File Descriptions

- **bootloader.asm**: The main bootloader code containing:
  - Entry point at `_start`
  - Print function for text output
  - Relocation logic
  - Partition table parsing (`getCHS`)
  - Disk read function (`diskread`)
  - Error handling

- **bootloader.h**: Defines the partition structure with fields for:
  - Bootable attribute
  - Starting CHS address
  - Partition type
  - Ending CHS address
  - LBA address
  - Number of sectors

- **bootloader.ld**: Linker script that defines memory regions:
  - Bootloader code at 0x7C00 (440 bytes)
  - Partition table at 0x7DBE (64 bytes)
  - Boot signature at 0x7DFE (2 bytes)

## How It Works

### Boot Process

1. **BIOS loads bootloader**: When the computer starts, BIOS reads the first sector (512 bytes) from the boot disk into memory at address 0x7C00

2. **Bootloader execution**: The bootloader begins execution at `_start`:
   - Sets up stack and segment registers
   - Checks if running from original load address (0x80 in DL register)
   - If at original address, relocates to 0x7800
   - After relocation, displays success message

3. **Partition detection**: The bootloader:
   - Waits for a key press
   - Scans the partition table for bootable partitions (attribute 0x80)
   - Extracts CHS (Cylinder-Head-Sector) information from the partition entry

4. **Disk read**: Uses BIOS INT 0x13 to read the boot sector from the partition

5. **Handoff**: Jumps to the loaded code at 0x7C00 to continue the boot process

### Memory Layout

```
0x7C00 - 0x7DB7: Bootloader code (440 bytes)
0x7DB8 - 0x7DBD: Reserved (6 bytes)
0x7DBE - 0x7DFD: Partition table (64 bytes, 4 entries × 16 bytes)
0x7DFE - 0x7DFF: Boot signature (0xAA55)
```

## Examples

### Example 1: Building from scratch

```bash
# Clone or navigate to the project directory
cd Grub_Bootloader

# Build the bootloader
make

# Verify the binary is exactly 512 bytes
ls -l bootloader
# Output should show: -rwxr-xr-x 1 user user 512 bootloader
```

### Example 2: Testing in QEMU with graphical output

```bash
# Run with graphical window instead of serial console
qemu-system-i386 -hda bootloader -m 512
```

### Example 3: Examining the binary

```bash
# View the raw binary in hex
xxd bootloader | head -n 32

# Check for the boot signature at the end
xxd bootloader | tail -n 2
# Should show: 00001f0: ... aa55
```

### Example 4: Manual assembly (without Makefile)

```bash
# Assemble
nasm -f elf bootloader.asm -o bootloader.o

# Link
ld -T bootloader.ld -m elf_i386 bootloader.o -o bootloader.elf

# Convert to binary
objcopy -I elf32-i386 -O binary bootloader.elf bootloader.bin

# Pad to 512 bytes
truncate -s %512 bootloader.bin

# Rename
mv bootloader.bin bootloader
```

### Partition Table Format

Each partition entry is 16 bytes:
- Byte 0: Bootable flag (0x80 = bootable, 0x00 = non-bootable)
- Bytes 1-3: Starting CHS address
- Byte 4: Partition type
- Bytes 5-7: Ending CHS address
- Bytes 8-11: Starting LBA
- Bytes 12-15: Total sectors

## Limitations

- Only supports MBR partition scheme (not GPT)
- Uses CHS addressing (legacy, not LBA)
- No filesystem support (reads raw sectors)
- No multiboot protocol support
- Fixed memory layout
- No advanced features like menu system or timeout

## Contributing

This is an educational project. Suggestions and improvements are welcome, especially those that help demonstrate bootloader concepts more clearly.

## Author

Created as an educational project to understand low-level system programming and boot process fundamentals.
````
