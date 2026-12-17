# ZecroVizR — Project context archive

> Generated 2026-12-18 from `Projects/ZecroVizR`. Complete included text files are embedded below.

## Project metadata

- Name: `ZecroVizR`
- Greek sin: iota
- Era: II — The Sins of Eternity and Decay
- Sin: Iota
- Portfolio status: WIP
- Subtitle: A Rust/Linux KVM hypervisor project with vCPU and device-bus components.
- Description: ZecroVizR is a Linux KVM virtual-machine monitor project centered on configurable vCPU execution modes, guest memory, and a shared PIO/MMIO device bus. Its modules organize a KVM wrapper, vCPU run loop, device trait, error types, and architecture-specific test bytes.
- GitHub repository: https://github.com/IhitplayzYT/ZecroVizR
- Technology stack: Rust 2021, Linux KVM, kvm-ioctls, kvm-bindings, vm-memory, vCPU / Device-Bus Concepts
- Source directory: `Projects/ZecroVizR/`
- Included readable files: 15 (96,713 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
ZecroVizR/
  .gitignore
  Cargo.lock
  Cargo.toml
  LICENSE
  README.md
  src/
  src/io.rs
  src/KVM/
  src/KVM/arch.rs
  src/KVM/kvm.rs
  src/KVM/kvm_err.rs
  src/KVM/mod.rs
  src/KVM/vcpu.rs
  src/main.rs
  src/utils.rs
  src/ZecroVM/
  src/ZecroVM/mod.rs
  src/ZecroVM/ZecroVm.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 41,362,796 bytes across files.
- `target/` — pruned directory; 123,067,357 bytes across files.

## Dependency and build files

- `Cargo.toml`

## README documentation and usage

### `README.md`

# ZecroVizR

A Rust-based hypervisor built on top of Linux KVM (Kernel-based Virtual Machine). ZecroVizR provides a lightweight, type-safe virtualization solution with support for multiple execution modes including single-threaded, multi-threaded, and SMP (Symmetric Multi-Processing) configurations.

## Why ZecroVizR?

ZecroVizR was created to explore and implement virtualization concepts using Rust's memory safety guarantees while leveraging Linux KVM for hardware-assisted virtualization. The project aims to provide:

- **Type-safe virtualization**: Rust's ownership system prevents common memory safety issues
- **Flexible execution modes**: Support for single-threaded, multi-threaded, and SMP configurations
- **Device abstraction**: A unified device bus interface for IO operations
- **Multi-architecture support**: Architecture-specific code for x86_64, aarch64, and riscv64
- **Educational value**: Clear, well-documented code for learning virtualization internals

## Features

- **KVM Integration**: Direct interaction with Linux KVM for hardware-assisted virtualization
- **Multiple Execution Modes**:
  - Single-threaded: 1 vCPU with inline execution loop
  - Multi-threaded: Multiple vCPUs without in-kernel irqchip
  - SMP: Multiple vCPUs with in-kernel irqchip and PIT support
- **Device Bus System**: Unified interface for PIO (Programmed I/O) and MMIO (Memory-Mapped I/O) operations
- **vCPU Management**: Spawning, initialization, and lifecycle management of virtual CPUs
- **Memory Management**: Guest memory allocation and user-space memory region setup
- **Error Handling**: Comprehensive error types for KVM, VCPU, and IO operations
- **Debug Support**: Optional debug mode with diagnostic output

## Dependencies

- `kvm-ioctls` (v0.16) - Safe wrappers for KVM ioctl operations
- `kvm-bindings` (=0.7.0) - Rust bindings for KVM structures
- `vm-memory` (v0.14) - Guest memory management utilities
- `libc` (v0.2) - FFI bindings for system calls and memory operations

## System Requirements

- Linux operating system with KVM support
- Hardware virtualization support (Intel VT-x or AMD-V)
- `/dev/kvm` device access (typically requires root or kvm group membership)
- Rust toolchain (edition 2021 or later)

## Installation

### Prerequisites

Ensure your system has KVM enabled:

```bash
# Check if KVM is available
ls -l /dev/kvm

# If not available, load the KVM modules
sudo modprobe kvm
sudo modprobe kvm_intel  # For Intel processors
# or
sudo modprobe kvm_amd    # For AMD processors
```

### Building from Source

```bash
# Clone the repository
git clone <repository-url>
cd ZecroVizR

# Build the project
cargo build --release

# The binary will be available at target/release/ZecroVizR
```

## Usage

### Command Line Options

```
Usage: ZecroVizR [OPTIONS]

Options:
  -c, --vcpus <N>    Number of virtual CPUs (default: 1)
      --smp          Enable SMP mode (irqchip + PIT; requires --vcpus >= 2)
      --dirty-log    Enable KVM dirty-page logging
  -a, --cmdline <S>  Kernel command line string
  -h, --help         Show this message

Modes:
  (no flags)          single-thread: 1 vCPU, inline run loop
  --vcpus 4           multi-thread:  4 vCPUs, no irqchip
  --vcpus 4 --smp     SMP:           4 vCPUs, in-kernel irqchip + PIT
```

### Examples

#### Single-threaded mode (default)
```bash
./target/release/ZecroVizR
```

#### Multi-threaded mode with 4 vCPUs
```bash
./target/release/ZecroVizR --vcpus 4
```

#### SMP mode with 4 vCPUs
```bash
./target/release/ZecroVizR --vcpus 4 --smp
```

#### With kernel command line
```bash
./target/release/ZecroVizR --vcpus 2 --cmdline "console=ttyS0 quiet"
```

#### Enable dirty page logging
```bash
./target/release/ZecroVizR --vcpus 4 --dirty-log
```

## Architecture

### Module Structure

```
src/
├── main.rs           # Entry point and argument parsing
├── KVM/
│   ├── kvm.rs        # Core KVM initialization and VM management
│   ├── vcpu.rs       # vCPU spawning, execution, and lifecycle
│   ├── kvm_err.rs    # KVM-specific error types
│   ├── arch.rs       # Architecture-specific test code
│   └── mod.rs        # Module exports
├── ZecroVM/
│   ├── ZecroVm.rs    # High-level VM abstraction (in development)
│   └── mod.rs        # Module exports
├── io.rs             # IO error handling and device interface
└── utils.rs          # Utility functions and configuration
```

### Key Components

#### DeviceBus
A thread-safe device bus that provides unified access to virtual devices through:
- PIO (Programmed I/O) operations
- MMIO (Memory-Mapped I/O) operations
- Device registration/unregistration
- SMP synchronization barriers
- Shutdown coordination

#### VCPU Management
- vCPU spawning with configurable execution modes
- CPUID binding and configuration
- Register initialization (CR0, CR4, EFER, segment registers)
- Execution loop with exit handling (MMIO, PIO, exceptions, etc.)

#### Memory Layout
- Guest memory: 512 MB (configurable)
- Kernel load address: 0x00100000 (1MB)
- Boot parameters: 0x00007000
- Command line: 0x00008000
- Boot stack: 0x00008FF0
- Initrd: 0x08000000 (128MB)

## Error Handling

The project uses comprehensive error types:

- **e_KVM**: KVM-specific errors (UnableToOpen, MemoryInsufficient, OverflowsCapacity, etc.)
- **e_VCPU**: vCPU-specific errors (InvalidVcpuSetup, CorruptedVCPU, Custom)
- **e_IO**: IO operation errors (FailedToRegisterDevice, UnableToGetDBUS, etc.)

All errors implement `Display` for user-friendly error messages and include debug information with file, line, and column details.

## Development

### Running Tests

```bash
cargo test
```

### Checking for Errors

```bash
cargo check
```

### Building with Debug Symbols

```bash
cargo build
```

### Formatting Code

```bash
cargo fmt
```

### Linting

```bash
cargo clippy
```

## License

This project is licensed under the GNU General Public License v3.0 only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass
- New features include appropriate documentation
- Error handling is comprehensive

## Current Status

This is an active development project. The core KVM integration is functional, but the high-level ZecroVM abstraction is still in development. Some features may be incomplete or subject to change.

## Safety Notes

- This software requires direct access to `/dev/kvm` and hardware virtualization features
- Improper use can affect system stability
- Always test in a controlled environment
- Some operations may require root privileges

## Acknowledgments

Built on top of the excellent KVM infrastructure provided by the Linux kernel and the Rust community's kvm-ioctls and kvm-bindings crates.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 3,890 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/io.rs`
- 13: `pub mod IO{`
- 18: `pub enum e_IO{`
- 26: `impl std::fmt::Display for e_IO{`
- 27: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 40: `pub type r_IO<T> = Result<T,e_IO>;`

### `src/main.rs`
- 18: `mod ZecroVM;`
- 19: `mod io;`
- 20: `mod KVM;`
- 21: `mod utils;`
- 24: `fn main() {`

### `src/utils.rs`
- 12: `pub mod utils {`
- 16: `pub fn DBG_STR(inject: &str) -> String {`
- 28: `pub struct Zecro_conf {`
- 35: `impl Zecro_conf {`
- 36: `fn new() -> Self{`
- 43: `pub fn parse_args() -> Zecro_conf{`
- 95: `const USAGE_STR: &str = "\n`

### `src/KVM/arch.rs`
- 13: `pub mod arch {`
- 22: `pub static asm_test_code: &'static [u8; 19] = &[`
- 38: `pub static asm_test_code: &'static [u8; 16] = &[`
- 51: `pub static asm_test_code: &'static [u8; 16] = &[`

### `src/KVM/kvm.rs`
- 13: `pub mod kvm {`
- 38: `pub const mem_size: u64 = 512 * 1024 * 1024; // 512 MB of guest memory`
- 40: `pub const guest_addr: u64 = 0x0000; // THe starting point of the guest memory space`
- 42: `pub const KERNEL_LOAD_ADDR: u64 = 0x00100000;  // 1MB,place wherebzImage protected-mode kernel is loaded.`
- 44: `pub const BOOT_PARAMS_ADDR: u64 = 0x00007000; // boot_params struct (zero-page) location.`
- 46: `pub const CMDLINE_ADDR: u64     = 0x00008000; // Kernel command line string`
- 50: `pub const BOOT_STACK_ADDR: u64  = 0x00008FF0;`
- 53: `pub const INITRD_ADDR: u64      = 0x08000000; // Placed at 128Mb`
- 55: `pub static mut DBG_FLAG: bool = false;`
- 80: `pub struct DeviceBus{`
- 88: `impl DeviceBus{`
- 104: `pub fn new(mode:ExecMode,vcpu_cnt: usize) -> Arc<Self>{`
- 133: `pub fn register_dev<T: Device+Send+Sync+'static>(&self,device:T) -> r_IO<bool>{`
- 163: `pub fn unregister_dev<T: Device+Send+Sync>(&self,device:T) -> r_IO<bool> {`
- 201: `pub fn pio_read(&self,port:u16,data: &mut [u8]) -> r_IO<bool>{`
- 236: `pub fn pio_write(&self,port:u16,data: &[u8]) -> r_IO<bool>{`
- 271: `pub fn mmio_read(&self,addr:u64,data: &mut [u8]) -> r_IO<bool>{`
- 306: `pub fn mmio_write(&self,addr:u64,data: &[u8]) -> r_IO<bool>{`
- 331: `pub fn smp_init(&self) {`
- 355: `pub fn try_shutdown(&self) -> r_IO<bool>{`
- 380: `pub fn is_shutdown_requested(&self) -> bool{`
- 409: `pub trait Device: Send + Sync{`
- 410: `fn pio_read(&self,port:u16,data: &mut [u8]) -> r_IO<bool>;`
- 411: `fn pio_write(&self,port:u16,data: &[u8]) -> r_IO<bool>;`
- 412: `fn mmio_read(&self,addr:u64,data: &mut [u8]) -> r_IO<bool>;`
- 413: `fn mmio_write(&self,addr:u64,data: &[u8]) -> r_IO<bool>;`
- 414: `fn pio_range(&self) -> Option<(u16,u16)> {None}`
- 415: `fn mmio_range(&self) -> Option<(u64,u64)> {None}`
- 435: `pub struct Vmm{`
- 454: `pub fn INIT_KVM(setup:vcpu_setup) -> r_KVM<bool> {`
- 564: `fn validate_vcpu_config(setup:vcpu_setup) -> r_VCPU<vcpu_setup>{`
- 581: `fn exec_mode_eval(setup:vcpu_setup) -> ExecMode{`
- 599: `fn open_dev_kvm() -> r_KVM<Kvm> {`
- 626: `fn bind_cpu_id(vcpu:&VcpuFd,vcpuid:u64,kvm:&Kvm) -> r_KVM<bool> {`
- 668: `fn init_registers(vcpu:&VcpuFd,bsp: bool) -> r_KVM<bool> {`
- 719: `fn create_vcpu(Vm_fd: VmFd,id: u64) -> r_KVM<VcpuFd>{`
- 736: `fn test_code(mmaped_addr: *mut u8) {`
- 753: `fn init_guest_mem() -> r_KVM<*mut u8> {`
- 784: `fn init_userspace(mmaped_addr: *mut u8) -> r_KVM<kvm_userspace_memory_region> {`

### `src/KVM/kvm_err.rs`
- 32: `pub enum e_KVM {`
- 41: `impl std::fmt::Display for e_KVM {`
- 42: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 62: `pub type r_KVM<T> = Result<T, e_KVM>;`

### `src/KVM/mod.rs`
- 12: `mod arch;`
- 13: `mod kvm;`
- 14: `mod kvm_err;`
- 15: `mod vcpu;`

### `src/KVM/vcpu.rs`
- 11: `pub mod vcpu{`
- 32: `pub struct Vcpu_wrapper{`
- 51: `pub struct vcpu_setup{`
- 80: `pub enum e_VCPU{`
- 107: `pub enum ExecMode{`
- 114: `impl Display for e_VCPU {`
- 115: `fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {`
- 134: `pub type r_VCPU<T> = Result<T,e_VCPU>;`
- 138: `impl vcpu_setup {`
- 154: `fn new(cnt:u64,smp:bool,dbg:bool) -> Self{`
- 182: `pub fn spawn_vcpu_threads(vcpus: Vec<VcpuFd>,Dbus: Arc<DeviceBus>,mode: ExecMode) -> Vec<JoinHandle<()>>{`
- 216: `pub fn exec_vcpu(vcpu: VcpuFd,id: u64,Dbus: Arc<DeviceBus>) {`

### `src/ZecroVM/mod.rs`
- 15: `mod ZecroVm;`

### `src/ZecroVM/ZecroVm.rs`
- 13: `pub mod ZecroVR{`
- 16: `pub struct ZecroVizR {`
- 21: `impl ZecroVizR{`
- 22: `pub fn new() -> Self {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 8 bytes; 1 lines; SHA-256 `b53ee26e6ff1da219b0563333a76d2c9ec19eec713d6ee54e11a1edacb0e9f3d`.

```text
target/
```

### `Cargo.toml`

- 259 bytes; 13 lines; SHA-256 `257d56f3420b48285c31417d9b1c2f8890407be2d9ccbbafb975797cac357e7e`.

```toml
[package]
name = "ZecroVizR"
description = "A Rust based Hypervisor"
version = "0.1.0"
edition = "2021"
license = "GPL-3.0-only"
license-file = "LICENSE"

[dependencies]
kvm-ioctls   = "0.16"
kvm-bindings = "=0.7.0"
vm-memory    = "0.14"
libc         = "0.2"
```

### `LICENSE`

- 35,191 bytes; 677 lines; SHA-256 `7463b729421c3559b90050f6eb03580db04247cd6c3b84407f0075f41b4ea05e`.

```text
Copyright (C) 2026 Ihit Rajesh Acharya 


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

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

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

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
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

### `README.md`

- 6,829 bytes; 230 lines; SHA-256 `e79a0151d3b537d67c86404a8b223143ddc0999bc231f768a40e097a3c6b4301`.

````md
# ZecroVizR

A Rust-based hypervisor built on top of Linux KVM (Kernel-based Virtual Machine). ZecroVizR provides a lightweight, type-safe virtualization solution with support for multiple execution modes including single-threaded, multi-threaded, and SMP (Symmetric Multi-Processing) configurations.

## Why ZecroVizR?

ZecroVizR was created to explore and implement virtualization concepts using Rust's memory safety guarantees while leveraging Linux KVM for hardware-assisted virtualization. The project aims to provide:

- **Type-safe virtualization**: Rust's ownership system prevents common memory safety issues
- **Flexible execution modes**: Support for single-threaded, multi-threaded, and SMP configurations
- **Device abstraction**: A unified device bus interface for IO operations
- **Multi-architecture support**: Architecture-specific code for x86_64, aarch64, and riscv64
- **Educational value**: Clear, well-documented code for learning virtualization internals

## Features

- **KVM Integration**: Direct interaction with Linux KVM for hardware-assisted virtualization
- **Multiple Execution Modes**:
  - Single-threaded: 1 vCPU with inline execution loop
  - Multi-threaded: Multiple vCPUs without in-kernel irqchip
  - SMP: Multiple vCPUs with in-kernel irqchip and PIT support
- **Device Bus System**: Unified interface for PIO (Programmed I/O) and MMIO (Memory-Mapped I/O) operations
- **vCPU Management**: Spawning, initialization, and lifecycle management of virtual CPUs
- **Memory Management**: Guest memory allocation and user-space memory region setup
- **Error Handling**: Comprehensive error types for KVM, VCPU, and IO operations
- **Debug Support**: Optional debug mode with diagnostic output

## Dependencies

- `kvm-ioctls` (v0.16) - Safe wrappers for KVM ioctl operations
- `kvm-bindings` (=0.7.0) - Rust bindings for KVM structures
- `vm-memory` (v0.14) - Guest memory management utilities
- `libc` (v0.2) - FFI bindings for system calls and memory operations

## System Requirements

- Linux operating system with KVM support
- Hardware virtualization support (Intel VT-x or AMD-V)
- `/dev/kvm` device access (typically requires root or kvm group membership)
- Rust toolchain (edition 2021 or later)

## Installation

### Prerequisites

Ensure your system has KVM enabled:

```bash
# Check if KVM is available
ls -l /dev/kvm

# If not available, load the KVM modules
sudo modprobe kvm
sudo modprobe kvm_intel  # For Intel processors
# or
sudo modprobe kvm_amd    # For AMD processors
```

### Building from Source

```bash
# Clone the repository
git clone <repository-url>
cd ZecroVizR

# Build the project
cargo build --release

# The binary will be available at target/release/ZecroVizR
```

## Usage

### Command Line Options

```
Usage: ZecroVizR [OPTIONS]

Options:
  -c, --vcpus <N>    Number of virtual CPUs (default: 1)
      --smp          Enable SMP mode (irqchip + PIT; requires --vcpus >= 2)
      --dirty-log    Enable KVM dirty-page logging
  -a, --cmdline <S>  Kernel command line string
  -h, --help         Show this message

Modes:
  (no flags)          single-thread: 1 vCPU, inline run loop
  --vcpus 4           multi-thread:  4 vCPUs, no irqchip
  --vcpus 4 --smp     SMP:           4 vCPUs, in-kernel irqchip + PIT
```

### Examples

#### Single-threaded mode (default)
```bash
./target/release/ZecroVizR
```

#### Multi-threaded mode with 4 vCPUs
```bash
./target/release/ZecroVizR --vcpus 4
```

#### SMP mode with 4 vCPUs
```bash
./target/release/ZecroVizR --vcpus 4 --smp
```

#### With kernel command line
```bash
./target/release/ZecroVizR --vcpus 2 --cmdline "console=ttyS0 quiet"
```

#### Enable dirty page logging
```bash
./target/release/ZecroVizR --vcpus 4 --dirty-log
```

## Architecture

### Module Structure

```
src/
├── main.rs           # Entry point and argument parsing
├── KVM/
│   ├── kvm.rs        # Core KVM initialization and VM management
│   ├── vcpu.rs       # vCPU spawning, execution, and lifecycle
│   ├── kvm_err.rs    # KVM-specific error types
│   ├── arch.rs       # Architecture-specific test code
│   └── mod.rs        # Module exports
├── ZecroVM/
│   ├── ZecroVm.rs    # High-level VM abstraction (in development)
│   └── mod.rs        # Module exports
├── io.rs             # IO error handling and device interface
└── utils.rs          # Utility functions and configuration
```

### Key Components

#### DeviceBus
A thread-safe device bus that provides unified access to virtual devices through:
- PIO (Programmed I/O) operations
- MMIO (Memory-Mapped I/O) operations
- Device registration/unregistration
- SMP synchronization barriers
- Shutdown coordination

#### VCPU Management
- vCPU spawning with configurable execution modes
- CPUID binding and configuration
- Register initialization (CR0, CR4, EFER, segment registers)
- Execution loop with exit handling (MMIO, PIO, exceptions, etc.)

#### Memory Layout
- Guest memory: 512 MB (configurable)
- Kernel load address: 0x00100000 (1MB)
- Boot parameters: 0x00007000
- Command line: 0x00008000
- Boot stack: 0x00008FF0
- Initrd: 0x08000000 (128MB)

## Error Handling

The project uses comprehensive error types:

- **e_KVM**: KVM-specific errors (UnableToOpen, MemoryInsufficient, OverflowsCapacity, etc.)
- **e_VCPU**: vCPU-specific errors (InvalidVcpuSetup, CorruptedVCPU, Custom)
- **e_IO**: IO operation errors (FailedToRegisterDevice, UnableToGetDBUS, etc.)

All errors implement `Display` for user-friendly error messages and include debug information with file, line, and column details.

## Development

### Running Tests

```bash
cargo test
```

### Checking for Errors

```bash
cargo check
```

### Building with Debug Symbols

```bash
cargo build
```

### Formatting Code

```bash
cargo fmt
```

### Linting

```bash
cargo clippy
```

## License

This project is licensed under the GNU General Public License v3.0 only. See the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please ensure:
- Code follows Rust best practices
- All tests pass
- New features include appropriate documentation
- Error handling is comprehensive

## Current Status

This is an active development project. The core KVM integration is functional, but the high-level ZecroVM abstraction is still in development. Some features may be incomplete or subject to change.

## Safety Notes

- This software requires direct access to `/dev/kvm` and hardware virtualization features
- Improper use can affect system stability
- Always test in a controlled environment
- Some operations may require root privileges

## Acknowledgments

Built on top of the excellent KVM infrastructure provided by the Linux kernel and the Rust community's kvm-ioctls and kvm-bindings crates.
````

### `src/io.rs`

- 1,301 bytes; 44 lines; SHA-256 `920eaa5ccaea85de1cd63f99a004cf8d6e3fc8c186613e90340cbcd78e07e8be`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */

#![allow(non_camel_case_types,non_upper_case_globals,non_snake_case,dead_code)]
pub mod IO{



#[derive(Debug,Clone)]
pub enum e_IO{
FailedToRegisterDevice(String),
FailedToUnregisterDevice(String),
UnableToGetDBUS(String),
ShutdownNotReady(String),
Custom(String)
}

impl std::fmt::Display for e_IO{
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self{
        e_IO::FailedToRegisterDevice(x) => write!(f,"[IO ERROR: Failed to register a device interface to DBUS]\n{}",x),
        e_IO::FailedToUnregisterDevice(x) => write!(f,"[IO ERROR: Failed to unregister a device interface to DBUS]\n{}",x),
        e_IO::UnableToGetDBUS(x) => write!(f,"[IO ERROR: Failed to capture the DBUS]\n{}",x),
        e_IO::Custom(x) => write!(f, "[IO ERROR: Custom Error]\n{}",x),
        e_IO::ShutdownNotReady(x) => write!(f, "[IO ERROR: Dbus is busy can't Shutdown]\n{}",x),
        }
    }


}

pub type r_IO<T> = Result<T,e_IO>;



}
```

### `src/KVM/arch.rs`

- 1,966 bytes; 57 lines; SHA-256 `86c3863e16fea6064c6ce03b09f3e9474e2884c173f23a61523b3ac2a45fdd8d`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */

// File for architecture dependent code
pub mod arch {

#[allow(non_camel_case_types, non_snake_case, unused_imports,non_upper_case_globals,dead_code)]

    ///
    ///   x86 based systems test code
    ///

    #[cfg(target_arch = "x86_64")]
    pub static asm_test_code: &'static [u8; 19] = &[
        0xba, 0xf8, 0x03, /* mov $0x3f8, %dx */
        0x00, 0xd8, /* add %bl, %al */
        0x04, b'0', /* add $'0', %al */
        0xee, /* out %al, %dx */
        0xec, /* in %dx, %al */
        0xc6, 0x06, 0x00, 0x80, 0x00, /* movl $0, (0x8000); This generates a MMIO Write. */
        0x8a, 0x16, 0x00, 0x80, /* movl (0x8000), %dl; This generates a MMIO Read. */
        0xf4, /* hlt */
    ];

    ///
    ///   ARM based systems test code
    ///

    #[cfg(target_arch = "aarch64")]
    pub static asm_test_code: &'static [u8; 16] = &[
        0x01, 0x00, 0x00, 0x10, /* adr x1, <this address> */
        0x22, 0x10, 0x00, 0xb9, /* str w2, [x1, #16]; write to this page */
        0x02, 0x00, 0x00, 0xb9, /* str w2, [x0]; This generates a MMIO Write. */
        0x00, 0x00, 0x00,
        0x14, /* b <this address>; shouldn't get here, but if so loop forever */
    ];

    ///
    ///   RISCV based systems test code
    ///

    #[cfg(target_arch = "riscv64")]
    pub static asm_test_code: &'static [u8; 16] = &[
        0x17, 0x03, 0x00, 0x00, // auipc t1, 0;     <this address> -> t1
        0xa3, 0x23, 0x73, 0x00, // sw t2, t1 + 7;   dirty current page
        0x23, 0x20, 0x75, 0x00, // sw t2, a0;       trigger MMIO exit
        0x6f, 0x00, 0x00, 0x00, // j .;shouldn't get here, but if so loop forever
    ];
}
```

### `src/KVM/kvm.rs`

- 29,265 bytes; 795 lines; SHA-256 `1c4b39fd22b5483e4d0d9824fadf3f0212af51ff76d53abf224a83a6e4a74aa1`.

````rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */


pub mod kvm {

    #![allow(non_camel_case_types, non_snake_case, unused_imports,non_upper_case_globals,dead_code)]
    // ****************************************  IMPORTS  ****************************************
    use crate::KVM::arch::{self, arch::asm_test_code};
    use crate::KVM::vcpu::vcpu::{ExecMode, Vcpu_wrapper, e_VCPU, r_VCPU, vcpu_setup,spawn_vcpu_threads};

    use kvm_bindings::{KVM_MAX_CPUID_ENTRIES, KVM_MEM_LOG_DIRTY_PAGES, kvm_pit_config, kvm_regs, kvm_userspace_memory_region};
    use kvm_ioctls::{Cap, DeviceFd, Kvm, VcpuFd, VmFd};
    use libc::KERNEL_VERSION;

    use crate::KVM::kvm_err::*;
    use crate::utils::utils::DBG_STR;
    use crate::io::IO::{r_IO,e_IO};
    use crate::*;
    use core::{panic, sync};
    use std::alloc::alloc;
    use std::sync::{Arc, Barrier, Mutex, RwLock};
    use std::thread;
    use std::io::Write;
    use std::slice;
    use std::{fmt::write, process::exit, ptr::null_mut};
    // ****************************************  IMPORTS  ****************************************

    // ****************************************  GLOBAL CONSTANTS  ****************************************
    pub const mem_size: u64 = 512 * 1024 * 1024; // 512 MB of guest memory 

    pub const guest_addr: u64 = 0x0000; // THe starting point of the guest memory space

    pub const KERNEL_LOAD_ADDR: u64 = 0x00100000;  // 1MB,place wherebzImage protected-mode kernel is loaded.

    pub const BOOT_PARAMS_ADDR: u64 = 0x00007000; // boot_params struct (zero-page) location.

    pub const CMDLINE_ADDR: u64     = 0x00008000; // Kernel command line string 

    /// Initial stack for vCPU0 during boot, Needs to be below the ROM hole (0xA0000) and not overlap anything above
    /// 0x8FF0 = top of the page just below 36KB — gives the stack room to grow down.
    pub const BOOT_STACK_ADDR: u64  = 0x00008FF0;

    /// Where initrd is loaded
    pub const INITRD_ADDR: u64      = 0x08000000; // Placed at 128Mb

    pub static mut DBG_FLAG: bool = false;
    // ****************************************  GLOBAL CONSTANTS  ****************************************


    // ****************************************  DATA STRUCTURES  ****************************************

    /// DeviceBus Struct
    /// 
    /// A universal interface used by the vcpus in single,multi and smp context to access the shared IO DBUS in a synchronous method 
    /// 
    /// # Members:
    /// -- mode: ExecMode -> To decide the mode of execution of the ZecroVizR can be SingleThreaded,MultiThreaded, and SMP.
    /// -- device: RwLock<Vec<Arc<dyn Device+Send+Sync>>> -> A RWLock enforced vector fo ref counted interfaces corresponding to the devie BUS 
    /// -- barrier:Option<Arc<Barrier>>, // Used for smp to ensure a common waitpoint
    /// -- collapse: Mutex<bool>, // Mutex to shutdown all threads
    /// 
    /// # Warn
    ///    ** Avoid instantiation directly or this may cause data inconsistency in the DBUS, leading to memory corruption and permanent software damage ** 
    /// 
    /// # Usage
    /// ```
    ///    let dbus = DeviceBus::new(ExecMode::Smp,2_u8);
    /// 
    /// ``` 
    /// 
    pub struct DeviceBus{
        // I kept only mode as public to ensure Dbus barrier and shutdown aren't unauthorisiably alterred
        pub mode: ExecMode, // To be used by the methods of the Device Bus
        device: RwLock<Vec<Arc<dyn Device+Send+Sync>>>, // ReadWrite locked vector of devices interface behind a concurrent smart pointer
        barrier:Option<Arc<Barrier>>, // Used for smp to ensure every worker is at same point
        collapse: Mutex<bool>, // To shutdown all threads as a fail safe
    }    

    impl DeviceBus{
        /// DeviceBus Functions
        ///
        /// To create/instantiate a new DBUS 
        /// # Argument
        ///    -- mode : ExecMode -> An enum used internally by memmber functions to ensure consistent vDBUS access
        ///    -- vcpu_cnt : usize -> The count of vcpu's that need to be spawned
        /// # Return
        ///    -- Arc<DeviceBus> -> A threadsafe ref counted DBUS 
        /// # Usage
        /// ```
        ///    let dbus = DeviceBus::new(ExecMode::Smp,2_u8);
        /// 
        /// ``` 
        ///
        
        pub fn new(mode:ExecMode,vcpu_cnt: usize) -> Arc<Self>{
            let barrier;
            if let ExecMode::Smp = mode{
                barrier = Some(Arc::new(Barrier::new(vcpu_cnt)));
            }else{
                barrier = None
            }
            Arc::new(Self { mode: mode, device: RwLock::new(Vec::new()), barrier, collapse: Mutex::new(false) })
        }

        /// DeviceBus Functions
        ///
        /// To register a new device to the DBUS
        /// 
        /// # Argument
        ///     -- device: dyn Device+Send+Sync -> An interface that implements both Sync and Send
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure : e_IO -> 
        ///             A wrapper enum containing the error
        /// # Usage
        /// ```
        /// dbus.register_dev(obj)?; // obj implemenets the Trait Device
        /// 
        /// ``` 
        ///

        pub fn register_dev<T: Device+Send+Sync+'static>(&self,device:T) -> r_IO<bool>{
            self.device.try_write().map_err(|op| {
                e_IO::FailedToRegisterDevice(
                    DBG_STR(&format!("Comprimise: Poisoned RWLock!\nReason: [{:?}]\n",op))
                )
            })
            ?.push(Arc::new(device));
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// To unregister a new device to the DBUS
        /// 
        /// # Argument
        ///     -- device: dyn Device+Send+Sync -> An interface that implements both Sync and Send
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure :
        ///            e_IO -> A wrapper enum containing the error
        ///        
        /// # Usage
        /// ```
        /// dbus.unregister_dev(obj)?; // obj implemenets the Trait Device
        /// 
        /// ``` 
        ///

        pub fn unregister_dev<T: Device+Send+Sync>(&self,device:T) -> r_IO<bool> {
            let idx  = self.device.try_read().map_err(|op| {
                e_IO::UnableToGetDBUS(DBG_STR(&format!("Comprimise: Poisoned RWLock!\nReason: [{:?}]\n",op)))
            })?.iter().position(|op| {
                let op_ptr = &**op as *const dyn Device as *const ();
                let dev_ptr = &device as *const T as *const ();
                op_ptr == dev_ptr
            });
            
            if let Some(x) = idx{
            self.device.try_write().map_err(|op| {
                e_IO::FailedToUnregisterDevice(DBG_STR(&format!("Comprimise: Poisoned RWLock during Unregistering!\nReason: [{:?}]\n",op)))
            })?.remove(x);
            }
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// Tries a programmed io read
        /// 
        /// # Argument
        ///     -- port : u16 ->  A 16 bit port which is connnected to the device 
        ///     -- data : &mut [u8] -> A mutable byte buffer for the data stream
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure :
        ///            e_IO -> A wrapper enum containing the error
        ///        
        /// # Usage
        /// ```
        /// dbus.pio_read(8080,&mut buff as &mut u8)?; 
        /// 
        /// ``` 
        ///

        pub fn pio_read(&self,port:u16,data: &mut [u8]) -> r_IO<bool>{
            self.device.try_read().map_err(|op| {
                e_IO::UnableToGetDBUS(DBG_STR(&format!("Comprimise: Poisoned RWLock!\nReason: [{:?}]\n",op)))
            })?.iter().for_each(|dev| {
                if let Some((l,r)) = dev.pio_range(){
                    if port > l && port< r{ 
                        dev.pio_read(port, data).unwrap();
                        return;
                    }
                }
            });
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// Tries a programmed io write
        /// 
        /// # Argument
        ///     -- port : u16 ->  A 16 bit port which is connnected to the device 
        ///     -- data : & [u8] -> A byte buffer that will be written to the io stream
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure :
        ///            e_IO -> A wrapper enum containing the error
        ///        
        /// # Usage
        /// ```
        /// dbus.pio_write(8080,&buff as &u8)?; 
        /// 
        /// ``` 
        ///

        pub fn pio_write(&self,port:u16,data: &[u8]) -> r_IO<bool>{
            self.device.try_read().map_err(|op| {
                e_IO::UnableToGetDBUS(DBG_STR(&format!("Comprimise: Poisoned RWLock!\nReason: [{:?}]\n",op)))
            })?.iter().for_each(|dev| {
                if let Some((l,r)) = dev.pio_range(){
                    if port > l && port < r{
                        dev.pio_write(port, data).unwrap();
                        return;
                    }
                }
            });
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// Tries a memory mapped io read
        /// 
        /// # Argument
        ///     -- addr : u64 ->  A 64 bit add
        ///     -- data : &mut [u8] -> A byte buffer that will be read into from the io stream
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure :
        ///            e_IO -> A wrapper enum containing the error
        ///        
        /// # Usage
        /// ```
        /// dbus.mmio_read(0x00018e34,&mut buff as &mut u8)?; 
        /// 
        /// ``` 
        ///

        pub fn mmio_read(&self,addr:u64,data: &mut [u8]) -> r_IO<bool>{
            self.device.try_read().map_err(|op| {
                e_IO::UnableToGetDBUS(DBG_STR(&format!("Comprimise: Poisoned RWLock!\nReason: [{:?}]\n",op)))
            })?.iter().for_each(|dev| {
                if let Some((l,r)) = dev.mmio_range(){
                    if addr > l  && addr < r{
                        dev.mmio_read(addr, data).unwrap();
                        return;
                    }
                }
            });
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// Tries a memory mapped io write 
        /// 
        /// # Argument
        ///     -- addr : u64 ->  A 64 bit add
        ///     -- data : &[u8] -> A byte buffer that will be written to the io stream 
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure :
        ///            e_IO -> A wrapper enum containing the error
        ///        
        /// # Usage
        /// ```
        /// dbus.mmio_write(0x00018e34,&buff as &u8)?; 
        /// 
        /// ``` 
        ///

        pub fn mmio_write(&self,addr:u64,data: &[u8]) -> r_IO<bool>{
            self.device.try_read().map_err(|op| {
                e_IO::UnableToGetDBUS(DBG_STR(&format!("Comprimise: Poisoned RWLock!\nReason: [{:?}]\n",op)))
            })?.iter().for_each(|dev| {
                if let Some((l,r)) = dev.mmio_range(){
                    if addr > l && addr < r {
                        dev.mmio_write(addr, data).unwrap();
                        return;
                    }
                }
            });
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// Used to ensure all the threads in the SMP config share and start synchronously at a common start 
        ///        
        /// # Usage
        /// ```
        /// dbus.smp_init();
        /// 
        /// ``` 
        ///

        pub fn smp_init(&self) {
            if let Some(barrier) = &self.barrier {
                barrier.wait();
            }
        }

        /// DeviceBus Functions
        ///
        /// Tries a shutdown
        /// 
        /// # Return
        ///    -- r_IO<bool> : A IO result returned
        ///        ## Success : 
        ///            Ok(true)
        ///        ## Failure :
        ///            e_IO -> A wrapper enum containing the error
        ///        
        /// # Usage
        /// ```
        /// dbus.try_shutdown();
        /// 
        /// ``` 
        ///

        pub fn try_shutdown(&self) -> r_IO<bool>{
            *self.collapse.try_lock().map_err(|op| {
                e_IO::ShutdownNotReady(
                    DBG_STR(&format!("Can't get shutdown lock!\nReason: [{:?}]\n",op))
                )
            }).unwrap() = true;
            Ok(true)
        }

        /// DeviceBus Functions
        ///
        /// Used my Vcpus to check if a shutdown is initiated
        ///
        /// # Return
        ///    -- bool: Boolean of whether a shutdown is initiated
        ///        
        /// # Usage
        /// ```
        /// if !dbus.is_shutdown_requested(){
        ///     ...
        /// }
        /// 
        /// ``` 
        ///
        
        pub fn is_shutdown_requested(&self) -> bool{
            *self.collapse.lock().expect("Lock is poisoned")
        }

    }

    /// Trait: Device
    /// 
    /// # Traits 
    ///    -- Sync
    ///    -- Send
    /// 
    /// # Methods provided :
    ///  -- fn pio_read(&self,port:u16,data: &mut [u8]) -> r_IO<bool> : Programmed IO read
    ///  -- fn pio_write(&self,port:u16,data: &[u8]) -> r_IO<bool> : Programmed IO write
    ///  -- fn mmio_read(&self,addr:u64,data: &mut [u8]) -> r_IO<bool> : Memory Mapped IO read
    ///  -- fn mmio_write(&self,addr:u64,data: &[u8]) -> r_IO<bool> : Memory Mapped IO write
    ///  -- fn pio_range(&self) -> Option<(u16,u16)> : PIO port range
    ///  -- fn mmio_range(&self) -> Option<(u64,u64)> : Addr range
    /// 
    /// # Usage
    /// ```
    /// impl Device for Dbus{
    /// ...
    /// }
    /// 
    /// ``` 
    ///

    pub trait Device: Send + Sync{
        fn pio_read(&self,port:u16,data: &mut [u8]) -> r_IO<bool>;
        fn pio_write(&self,port:u16,data: &[u8]) -> r_IO<bool>;
        fn mmio_read(&self,addr:u64,data: &mut [u8]) -> r_IO<bool>;
        fn mmio_write(&self,addr:u64,data: &[u8]) -> r_IO<bool>;
        fn pio_range(&self) -> Option<(u16,u16)> {None}
        fn mmio_range(&self) -> Option<(u64,u64)> {None}
    }


    /// Wrapper VM struct and related data
    /// # Struct Members
    ///  -- kvm: Kvm -> The kvm struct
    ///  -- vm_fd: VmFd -> The fd associated with the KVM
    ///  -- guest_mem:*mut u8 -> The base addr of guest addr space
    ///  -- exec_mode:ExecMode -> The execution mode of the VM
    ///  -- device:Arc<DeviceBus> -> The dbus
    ///  -- vcpu_cnt: u64 -> The count of VCPU threads
    /// 
    /// # Usage
    /// ```
    ///Vmm{kvm: Kvm,vm_fd: VmFd,guest_mem:*mut u8,exec_mode:ExecMode,device:Arc<DeviceBus>,vcpu_cnt: u64};
    /// 
    /// ```
    /// 

    pub struct Vmm{
        kvm: Kvm,
        vm_fd: VmFd,
        guest_mem:*mut u8,
        exec_mode:ExecMode,
        device:Arc<DeviceBus>,
        vcpu_cnt: u64,
    }


    // *** Required block for DeviceBus trait dependency
    unsafe impl Send for Vmm{}
    unsafe impl Sync for Vmm{}

    // ****************************************  DATA STRUCTURES  ****************************************


    // ****************************************  MAIN API  ****************************************

    pub fn INIT_KVM(setup:vcpu_setup) -> r_KVM<bool> {
        let setup = validate_vcpu_config(setup).map_err(|op| {
            e_KVM::Custom(format!("{:?}",e_VCPU::InvalidVcpuSetup(DBG_STR(&format!(
                "Invalid vCPU config recieved\nReason: [ {:?} ]\n",
                op
            )))))
        })?;

        unsafe{DBG_FLAG = setup.dbg;}
        
        let mode = exec_mode_eval(setup); // An enum for if let matching 

        let Vkvm = open_dev_kvm()?; // Validated KVM and /dev/kvm created 

        let Vm_fd: VmFd = Vkvm.create_vm().map_err(|op| {
            e_KVM::UnableToOpen(DBG_STR(&format!(
                "Unable to Open:{:?}\nReason: [ {:?} ]\n",
                "/dev/kvm", op
            )))
        })?; // Initilaised the VM


        let guest_memory = init_guest_mem()?;
        let user_space = init_userspace(guest_memory)?;

        unsafe { Vm_fd.set_user_memory_region(user_space).map_err(|e| {
                e_KVM::MemoryInsufficient(DBG_STR(&format!(
                    "KVM_SET_USER_MEMORY_REGION failed\nReason: [ {:?} ]", e
                )))
            })?;
        }

        if setup.dbg {
            test_code(guest_memory as *mut u8);
        }

        Vm_fd.create_irq_chip().map_err(|op| {
            e_KVM::Custom(DBG_STR(&format!(
                "Unable to set In-kernel interrupt controller:\nReason: [ {:?} ]\n",
                op
            )))
        })?; // Setup in kernel interrupts for smp systems

        let pit = kvm_pit_config{flags:0,..Default::default()};
        Vm_fd.create_pit2(pit).map_err(|op| {
            e_KVM::Custom(DBG_STR(&format!(
                "Unable to set In-kernel timed interrupts:\nReason: [ {:?} ]\n",
                op
            )))
        })?; // Setup to maintain in kernel timed interrupts

        let mx_vcpu_ids = Vkvm.get_max_vcpu_id() as u64;
        if setup.cnt > mx_vcpu_ids {
            return Err(e_KVM::OverflowsCapacity(
                DBG_STR("The number of vcpus provided exceeds the KVM's max vcpu_id capacity")
            ));
        }

        let mut vCPUs: Vec<VcpuFd> = Vec::new();
        for id in 0..setup.cnt {
            let fd = Vm_fd.create_vcpu(id).map_err(|op| {
                e_KVM::OverflowsCapacity(DBG_STR(&format!(
                    "Unable to create any more vcpus:\nReason: [ {:?} ]\n",
                    op
                )))
            })?;
            if let Ok(true) = init_registers(&fd, id == 0){
            }else{
                panic!("A vcpu wasn't able to be started")
            }

            if let Ok(true) = bind_cpu_id(&fd, id, &Vkvm){
            }else{
                panic!("A vcpu wasn't binded to its cpu_id")
                
            }
            vCPUs.push(fd);
        }

        let Dbus = DeviceBus::new(mode, setup.cnt as usize);

        let handles = spawn_vcpu_threads(vCPUs,Dbus,mode);

        for (id,h) in handles.into_iter().enumerate() {
            if let Err(e) = h.join() {
                return Err(e_KVM::Custom(DBG_STR(&format!("A thread panicked for the vCPU with Id:{}\nReason:{:?}",id,e))));
            }

        }

        Ok(true)
    }

    // ****************************************  MAIN API  ****************************************

    // ****************************************  INNER FUNCTIONS  ****************************************

    /// Validate the Vcpu_setup struct
    /// 
    /// # Arguments
    ///  -- setup : vcpu_setup -> The vcpu struct that needs to be validated
    /// 
    /// # Return
    ///    -- r_VCPU<vcpu_setup> : A VCPU result containinng the validated vcpu_setup struct
    ///        ## Success : 
    ///            Ok(vcpu_setup)
    ///        ## Failure :
    ///            e_VCPU -> A wrapper enum containing the error
    /// 
    
    fn validate_vcpu_config(setup:vcpu_setup) -> r_VCPU<vcpu_setup>{
        let max_threads = std::thread::available_parallelism().map(|n| n.get()).unwrap_or(1) as u64;
        if (setup.smp && (setup.cnt > 1 && setup.cnt < max_threads)) && (!setup.smp && (setup.cnt > 0 && setup.cnt < max_threads)){
            Ok(setup)
        }else{ 
            Err(e_VCPU::InvalidVcpuSetup(DBG_STR("Invaild vCPU config")))
        }
    }

    /// Evaluates the execution mode based on the Vcpu_setup struct
    /// 
    /// # Arguments
    ///  -- setup : vcpu_setup -> The vcpu struct that corresponds to the kvm
    /// # Return
    ///    -- ExecMode : Returns the execmode enum containing the mode of execution derived from the vcpu_setup struct
    /// 

    fn exec_mode_eval(setup:vcpu_setup) -> ExecMode{
      match (setup.cnt,setup.smp) {
             (1,_) => ExecMode::SingleThreaded,
             (_,false) => ExecMode::MultiThreaded,
             (_,true) => ExecMode::Smp
        }
    }

    /// Opens the chareacter device file /dev/kvm for communication with the host operating system
    /// 
    /// # Return
    ///    -- r_KVM<Kvm> : A KVM result containinng the opened Kvm
    ///        ## Success : 
    ///            Ok(Kvm)
    ///        ## Failure :
    ///            e_KVM -> A wrapper enum containing the error
    /// 
    
    fn open_dev_kvm() -> r_KVM<Kvm> {
        let kvm = Kvm::new().unwrap_or_else(|e| {
            eprintln!("{}", DBG_STR(&format!("{:?}", e)[..]));
            exit(-1);
        });
        assert_eq!(kvm.get_api_version(), 12);
        assert!(kvm.check_extension(Cap::UserMemory));
        assert!(kvm.check_extension(Cap::ImmediateExit));
        assert!(kvm.check_extension(Cap::Irqchip));
        Ok(kvm)
    }

    /// Binds the vcpu to a cpuid specified for the kvm
    /// 
    /// # Argument
    ///  vcpu:&Vcpu Fd -> The fd of the vcpu who we assigning the cpuid to
    ///  vcpuid:u64 -> The cpuid we try to bind the vcpu to
    ///  kvm:&Kvm -> The kvm for which cpu we try this bind
    /// 
    /// # Return
    ///    -- r_KVM<bool> : A KVM result containing the success status
    ///        ## Success : 
    ///            Ok(true)
    ///        ## Failure :
    ///            e_KVM -> A wrapper enum containing the error
    /// 

    fn bind_cpu_id(vcpu:&VcpuFd,vcpuid:u64,kvm:&Kvm) -> r_KVM<bool> {
        let mut allocated_cpuid = kvm.get_supported_cpuid(KVM_MAX_CPUID_ENTRIES).map_err(|op| {
            e_KVM::InvalidMaximum(DBG_STR(&format!(
                "Larger argument passed then expected:\nMax=>({:?})\nReason: [ {:?} ]\n",
                KVM_MAX_CPUID_ENTRIES, op
            )))
        })?;

        for i in allocated_cpuid.as_mut_slice(){
            if i.function == 1{
                i.ebx = (i.ebx & 0x00ffffff) | ((vcpuid << 24) as u32);
            }
            // THis is to preven userspace access to the initrd code 
            if i.function == 0x80000001{
                i.ecx &= !(1 << 5);
            }

        }
        vcpu.set_cpuid2(&allocated_cpuid).map_err(|op| {
            e_KVM::Custom(format!("{:?}",e_VCPU::CorruptedVCPU(DBG_STR(&format!(
                "Unable to write alloced CPUid to vcpu:\nVcpu_id: {}\nReason: [ {:?} ]\n",
                vcpuid, op
            )))))
        })?;

        Ok(true)
    }

    /// Inits the registers and memspace flags for the vcpu 
    /// 
    /// # Argument
    ///  vcpu:&Vcpu Fd -> The fd of the vcpu who we assigning the cpuid to
    ///  bsp: bool -> Some special regs need to be set for the first cpu thread  
    /// 
    /// # Return
    ///    -- r_KVM<bool> : A KVM result containing the success status
    ///        ## Success : 
    ///            Ok(true)
    ///        ## Failure :
    ///            e_KVM -> A wrapper enum containing the error
    /// 
    
    fn init_registers(vcpu:&VcpuFd,bsp: bool) -> r_KVM<bool> {
        let mut spec_regs = vcpu.get_sregs().map_err(|op| {
           e_KVM::Custom(format!("{:?}",e_VCPU::CorruptedVCPU(DBG_STR(&format!("Unable to retrieve vCpu Spec_Registers\nTarget VcpuFd:{:?}\nReason:[ {:?} ]",vcpu,op)))))
        })?;
        // This is VIMP Spec_reg it controls the vCPU operation and architectural intricises
        spec_regs.cr0 = /* Paging */ (1 << 31) | /* Alignment */ (1 << 18) | /* Write protected CPU */ (1 << 16) | /* Use FPU for numeric errors */ (1 << 5) | /* Modern cpu req */ (1 << 4) | /* Monitor Copressing */ (1 << 1) | /* Switch Real -> Proctected mode*/ 1;
        spec_regs.cr4 = 0x000006f8; // Some more extended features used by the CPU and OS
        spec_regs.efer = 0x00000d01; // To eneter long mode [64 bit registers mode BABY!!]

        // Flat unpaged code segment
        spec_regs.cs.base = 0; // Set base reg
        spec_regs.cs.limit = 0xffffffff; // Set max size of code segemnt
        spec_regs.cs.g = 1; // Makes segemnts in pages(4kB)
        spec_regs.cs.db = 0; // In 64 bit ignored if cs.l =1 
        spec_regs.cs.l = 1; // Enable 64 bit mdoe for the cs code segment
        spec_regs.cs.present = 1; // To show valid code segment
        spec_regs.cs.dpl = 0; // Kernel mode for this segment 
        spec_regs.cs.s = 1; // To mark segemnt as code segment   
        spec_regs.cs.type_ = 11;
        vcpu.set_sregs(&spec_regs).map_err(|op| {
           e_KVM::Custom(format!("{:?}",e_VCPU::CorruptedVCPU(DBG_STR(&format!("Unable to update the vCpu Spec_Registers\nTarget VcpuFd:{:?}\nReason:[ {:?} ]",vcpu,op)))))
        })?;

        let regs = kvm_regs{
        rip: if bsp {KERNEL_LOAD_ADDR} else {0},
        rsp: if bsp {BOOT_STACK_ADDR} else {0},
        rsi: if bsp {BOOT_PARAMS_ADDR} else {0},
        rflags: 0x0002,   // Set for x86
        rbp: 0,
        ..Default::default()
        };

        vcpu.set_regs(&regs).map_err(|op| {
           e_KVM::Custom(format!("{:?}",e_VCPU::CorruptedVCPU(DBG_STR(&format!("Unable to update the vCpu Registers\nTarget VcpuFd:{:?}\nReason:[ {:?} ]",vcpu,op)))))
        })?;       
        Ok(true)
    }

    /// Inits the vcpu to be used 
    /// 
    /// # Argument
    ///   Vm_fd:Vmfd -> The fd of the of the Vm for whom we are trying to create the vcpu
    ///   id:u64 -> The id we trying to create the vcpu with[NOTE: This ID is only for usage in the following namespace it is not the actual id allocated by the hardware]
    /// # Return
    ///    -- r_KVM<VcpuFD> : A KVM result containing the fd of the created Vcpu
    ///        ## Success :  
    ///            Ok(VcpuFD)
    ///        ## Failure :
    ///            e_KVM -> A wrapper enum containing the error
    /// 

    fn create_vcpu(Vm_fd: VmFd,id: u64) -> r_KVM<VcpuFd>{
        let v_cpu0_fd = Vm_fd.create_vcpu(id).map_err(|op| {
            e_KVM::Custom(DBG_STR(&format!(
                "Unable to init vcpu{}\nReason:[ {:?} ]",
                0, op
            )))
        })?;
        
        Ok(v_cpu0_fd)
    }

    /// Responsible for loading the cpu specific code into the memory addr
    /// 
    /// # Argument
    ///    mmaped_addr:*mut u8 -> A pointer to where the code has to be written into
    ///  

    fn test_code(mmaped_addr: *mut u8) {
        unsafe {
            let mut slice_view = slice::from_raw_parts_mut(mmaped_addr, mem_size as usize);
            slice_view.write(asm_test_code).unwrap();
        };
    }

    /// Inits the memory for the guest memspace
    /// 
    /// # Return
    ///    -- r_KVM<*mut u8> : A KVM result containing the address of the start of the guestmem allocated
    ///        ## Success :  
    ///           Ok(*mut u8)
    ///        ## Failure :
    ///            e_KVM -> A wrapper enum containing the error
    /// 

    fn init_guest_mem() -> r_KVM<*mut u8> {
        let ret: *mut u8 = unsafe {
            libc::mmap(
                null_mut(),
                mem_size as usize,
                libc::PROT_READ | libc::PROT_WRITE | libc::PROT_EXEC, // Allocated unprotected memory
                // to be used for
                // reading,writing and executing
                libc::MAP_ANONYMOUS | libc::MAP_ANONYMOUS | libc::MAP_NORESERVE, // Following flags are
                // for
                -1,
                0,
            ) as *mut u8
        };
        assert_ne!(ret, libc::MAP_FAILED as *mut u8);
        Ok(ret)
    }

    /// Formats and marks the mmaped addr into the userspace
    /// 
    /// # Argument
    ///   mmaped_addr:*mut u8 -> The addr of the allocated memory
    /// 
    /// # Return
    ///    -- r_KVM<kvm_userspace_memory_region> : A KVM result containing the kvm_userspace_memroy_region struct
    ///        ## Success :  
    ///            Ok(kvm_userspace_memory_region)
    ///        ## Failure :
    ///            e_KVM -> A wrapper enum containing the error
    /// 

    fn init_userspace(mmaped_addr: *mut u8) -> r_KVM<kvm_userspace_memory_region> {
        Ok(kvm_userspace_memory_region {
            slot: 0,
            guest_phys_addr: guest_addr,
            memory_size: mem_size,
            userspace_addr: mmaped_addr as u64,
            flags: KVM_MEM_LOG_DIRTY_PAGES,
        })
    }

    // ****************************************  INNER FUNCTIONS  ****************************************
}
````

### `src/KVM/kvm_err.rs`

- 2,106 bytes; 62 lines; SHA-256 `ffe948000e9be10c85baa5b1d1d1b9113213d5f7bd69df33e2b2efae389dec05`.

````rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */


#[allow(non_camel_case_types, non_snake_case, unused_imports,non_upper_case_globals,dead_code)]

    /// Kvm error enum 
    /// The error returned by the functions
    ///
    /// # Derived 
    ///    -- Debug
    ///    -- Clone
    ///    -- PartialEq
    /// 
    /// # Usage
    /// ```
    /// e_KVM::Custom("Misc err".to_string());
    /// e_KVM::UnableToOpen("diagnostic".to_string());
    /// 
    /// ``` 
    ///

    #[derive(Debug, Clone, PartialEq)]
    pub enum e_KVM {
        UnableToOpen(String),
        MemoryInsufficient(String),
        InvalidMaximum(String),
        InvalidMinimum(String),
        OverflowsCapacity(String),
        Custom(String), // For nested Errors and small unmapped errors and also for error propagation
    }

    impl std::fmt::Display for e_KVM {
        fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
            match self {
                e_KVM::UnableToOpen(x) => write!(f, "[KVM ERROR: UnableToOpenFile]\n{}", x),
                e_KVM::Custom(x) => write!(f, "[KVM ERROR: Custom Error]\n{}", x),
                e_KVM::MemoryInsufficient(x) => write!(f, "[KVM ERROR: Insufficient Memory]\n{}",x),
                e_KVM::InvalidMaximum(x) => write!(f, "[KVM ERROR: Invalid Count [Exceeds Maximum]]\n{}",x),
                e_KVM::InvalidMinimum(x) => write!(f, "[KVM ERROR: Invalid Count [Less than Minimum]]\n{}",x),
                e_KVM::OverflowsCapacity(x) => write!(f, "[KVM ERROR: Violates the KVM's Constraints]\n{}",x),
            }
        }
    }


    /// Return Type
    ///  Result<T,e_KVM>
    /// # Meaning 
    /// -- Success: T -> Parametrised type specified 
    /// -- Failure: e_KVM -> Suitable e_KVM error
    /// 
    
    pub type r_KVM<T> = Result<T, e_KVM>;
````

### `src/KVM/mod.rs`

- 382 bytes; 15 lines; SHA-256 `1f0d96b6c6a22981576aef2ec3d1098998130365ac2acb537c68a98f4cc4ae16`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */

mod arch;
mod kvm;
mod kvm_err;
mod vcpu;
```

### `src/KVM/vcpu.rs`

- 10,804 bytes; 316 lines; SHA-256 `9e0cd6e7cf650346ee4408f11307120d6458c1cde605638b72ec1ee4666b52b1`.

````rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */
pub mod vcpu{
#![allow(non_camel_case_types, non_snake_case, unused_imports,non_upper_case_globals,dead_code)]

    use kvm_ioctls::{VcpuExit, VcpuFd};
    use std::{fmt::Display, sync::Arc, thread::{self, JoinHandle}};

    use crate::KVM::kvm::kvm::{DBG_FLAG, DeviceBus};


    /// Vcpu Wrapper struct
    /// # Members:
    /// -- id:u64 -> The namespace id of vcpu
    /// -- vcpu_fd:VcpuFd -> The Fd of the Vcpu
    /// 
    /// # Usage
    /// ``` 
    /// Vcpu_wrapper{id:0,vcpu_fd};
    /// ``` 
    ///
    
    #[derive(Debug)]
    pub struct Vcpu_wrapper{
    pub id: u64,
    pub vcpu_fd: VcpuFd,
    }

    /// Vcpu setup struct
    ///
    /// # Members:
    /// -- cnt: u64 -> The total count of vcpus to be created 
    /// -- smp: bool -> Flag for smp config (true -> smp,false -> Single/Multi)
    /// -- dbg: bool -> The debug flag
    /// # Usage
    /// ```
    /// vcpu_setup{cnt: 2,dbg:false,smp:true};
    /// 
    /// ``` 
    ///

    #[derive(Debug,Clone, Copy)]
    pub struct vcpu_setup{
        pub cnt: u64,
        pub smp: bool,
        pub dbg: bool,
    }

    /// Vcpu error enum 
    /// The error returned by the functions
    ///
    /// # Derived 
    ///    -- Debug
    ///    -- Clone
    ///    -- PartialEq
    /// 
    /// # Provides
    ///    -- InvalidVcpuSetup(String)
    ///    -- CorruptedVCPU(String)
    ///    -- Custom(String)
    ///  
    /// # Usage
    /// ```
    /// e_VCPU::Custom("Misc err".to_string());
    /// e_VCPU::CorruptedVCPU("diagnostic".to_string());
    /// 
    /// ``` 
    ///
 

    #[derive(Debug,Clone,PartialEq)]
    pub enum e_VCPU{
    InvalidVcpuSetup(String),
    CorruptedVCPU(String),
    Custom(String),
    }

    /// ExecMode enum 
    ///
    /// # Derived 
    ///    -- Debug
    ///    -- Clone
    ///    -- Copy
    ///    -- PartialEq 
    /// 
    /// # Provides
    ///    -- SingleThreaded
    ///    -- MultiThreaded
    ///    -- Smp
    ///  
    /// # Usage
    /// ```
    /// ExecMode::Smp;
    /// ExecMode::MultiThreaded
    /// ``` 
    ///

    #[derive(Debug,Clone, Copy,PartialEq)]
    pub enum ExecMode{
        SingleThreaded,
        MultiThreaded,
        Smp,
    }


    impl Display for e_VCPU {
        fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
            match self{
                e_VCPU::InvalidVcpuSetup(x) => write!(f, "[VCPU ERROR: Inconsistent vCPU config]\n{}",x),
                e_VCPU::CorruptedVCPU(x) => write!(f, "[VCPU ERROR: Corrupted/Inconsistent vCPU]\n{}",x),
                e_VCPU::Custom(x) => write!(f, "[VCPU ERROR: Custom Error]\n{}",x)
            }
        }

    }


    /// Return Type
    ///  Result<T,e_VCPU>
    /// 
    /// # Meaning 
    /// -- Success: T -> Parametrised type specified 
    /// -- Failure: e_VCPU -> Suitable e_VCPU error
    /// 

    pub type r_VCPU<T> = Result<T,e_VCPU>;



    impl vcpu_setup {

        /// vcpu_setup Helper function
        /// Initialises the Vcpu struct and validates it
        /// 
        /// # Arguments
        ///   -- cnt:u64 -> The cnt of threads 
        ///   -- smp:bool -> The smp flag
        ///   -- dbg:bool ->  The debug flag
        /// 
        /// # Example
        /// ```
        /// vcpu_setup::new(2,false,true);
        /// 
        /// ``` 

        fn new(cnt:u64,smp:bool,dbg:bool) -> Self{
        let max_threads = std::thread::available_parallelism().map(|n| n.get()).unwrap_or(1) as u64;
            Self{
               cnt:if cnt > 0 && cnt < max_threads {cnt}else {1},
               smp: if smp && (cnt >0 && cnt < max_threads) {smp}else {false},
               dbg 
            }
        }
    }

    /// Spawns, initialises and satisfies the dependencies of the Vcpu based on execmode 
    /// 
    /// # Arguments
    ///   -- vcpus: Vec<VcpuFd> -> A vector of Vcpus to be spawned 
    ///   -- Dbus: Arc<DeviceBus> -> The Dbus to be shared by the vcpus
    ///   -- mode: ExecMode> -> The execmode of the Vcpus provided 
    ///
    /// # Returns
    ///     Vec<JoinHandle<()>> -> Vectors of join handles to provide wait,join operations of the Vcpus and also allow for returning the value returned by the each of the processes ran on the Vpcus
    /// #
    /// 
    /// # Example
    /// ```
    /// spawn_vcpu_threads(vec![t1,t2,...],dbus,ExecMode::MultiThreaded);
    /// 
    /// ``` 
    /// 

    pub fn spawn_vcpu_threads(vcpus: Vec<VcpuFd>,Dbus: Arc<DeviceBus>,mode: ExecMode) -> Vec<JoinHandle<()>>{
        match mode {
            ExecMode::SingleThreaded => {
                assert_eq!(vcpus.len(),1);
                let fd = vcpus.into_iter().next().unwrap();
                exec_vcpu(fd,0,Arc::clone(&Dbus));
                vec![]
            },
            ExecMode::MultiThreaded | ExecMode::Smp => {
                vcpus.into_iter().enumerate().map(|(id, fd)| {
                    let c_bus = Arc::clone(&Dbus);
                    thread::Builder::new()
                    .name(format!("vcpu-{id}"))
                    .spawn(move || exec_vcpu(fd,id as u64,Arc::clone(&c_bus)))
                    .expect(&format!("A vcpu-{} failed to become a thread",id))
            }).collect()
            },
        }
    }

    /// Starts the execution of the vpcu 
    /// 
    /// # Arguments
    ///   -- vcpu: VcpuFd -> The vcpu to start executing to be spawned 
    ///   -- Dbus: Arc<DeviceBus> -> The Dbus to be provided to the executing Vcpu 
    ///   -- id: u64 -> The namespaced id of the vcpu
    /// 
    /// # Example
    /// ```
    /// exec_mode(vcpu_fd,0,dbus);
    /// 
    /// ```
    ///    

    pub fn exec_vcpu(vcpu: VcpuFd,id: u64,Dbus: Arc<DeviceBus>) {
        Dbus.smp_init();
        loop {
            if Dbus.is_shutdown_requested() {
                eprintln!("Exiting process with vCPU:{id} due to SHUTDOWN initaiated");
                break;
            }
            match vcpu.run() {
                Ok(exit) => {
                    match exit{
                        VcpuExit::Shutdown => {
                            eprintln!("vCPU:{id} Initiating global shutdown");
                            if !Dbus.try_shutdown().unwrap_or_else(|err| {eprintln!("Error occured while trying to shutdown{:?}",err);false}){
                              panic!("EXIT:In Fatal state "); 
                            }
                            break;
                        },
                        VcpuExit::MmioRead(addr,data ) => {
                            if let Err(err) = Dbus.mmio_read(addr, data){
                                eprintln!("vCPU:{id}\nFailed to read from Address:{addr}\nReason:{err:?}");
                                break; // Done to ensure that corrupted vcpu doesnt keep executing
                            }
                        },
                        VcpuExit::MmioWrite(addr,data ) => {
                            if let Err(err) = Dbus.mmio_write(addr, data){
                                eprintln!("vCPU:{id}\nFailed to write to Address:{addr}\nReason:{err:?}");
                                break; // Done to ensure that corrupted vcpu doesnt keep executing
                            }
                        },
                        VcpuExit::IoIn(port,data ) => {
                            if let Err(err) = Dbus.pio_read(port, data){
                                eprintln!("vCPU:{id}\nFailed to read from Port:{port}\nReason:{err:?}");
                                break; // Done to ensure that corrupted vcpu doesnt keep executing
                            }
                        },
                        VcpuExit::IoOut(port,data ) => {
                            if let Err(err) = Dbus.pio_write(port, data){
                                eprintln!("vCPU:{id}\nFailed to write to Port:{port}\nReason:{err:?}");
                                break; // Done to ensure that corrupted vcpu doesnt keep executing
                            }
                        },
                        VcpuExit::Exception => {
                            eprintln!("vCPU: {id}\nUnhandled kvm exception occured");
                            if !Dbus.try_shutdown().unwrap_or_else(|err| {eprintln!("Error occured while trying to shutdown{:?}",err);false}){
                              panic!("EXIT: Kvm exception occured"); 
                            }
                            break;
                        },
                        VcpuExit::Unknown => {
                            eprintln!("vCPU: {id}\nUnknown reason for exit");
                            if !Dbus.try_shutdown().unwrap_or_else(|err| {eprintln!("Error occured while trying to shutdown{:?}",err);false}){
                              panic!("EXIT: Unknown reason for exit"); 
                            }
                            break;
                        },

                        VcpuExit::Hlt => {
                            if Dbus.mode == ExecMode::SingleThreaded{
                                if !Dbus.try_shutdown().unwrap_or_else(|err| {eprintln!("Error occured while trying to shutdown{:?}",err);false}){
                                    panic!("EXIT:In Fatal state "); 
                                }
                                break;
                            }
                            std::thread::yield_now();

                        },
                        VcpuExit::Debug(dbg) => {
                            if unsafe{DBG_FLAG == true} { eprintln!("Diagnositic:\nException Code:{}\nRIP reg position = {:#x}",dbg.exception,dbg.pc);}
                        },
                        VcpuExit::Unsupported(x) => {
                          eprintln!("Some unsupported error occured that is not part of current dev release of KVM:{x}")  
                        },
                        other => {
                            eprintln!("vCPU:{id}\nUnhandled exit {other:?}");
                        }

                    }

                },
                e => {
                        eprintln!("vCPU:{id} Initiating global shutdown\nReason: {e:?}");
                        if !Dbus.try_shutdown().unwrap_or_else(|err| {eprintln!("Error occured while trying to shutdown{:?}",err);false}){
                            panic!("EXIT:In Fatal state "); 
                        }
                        break;
                    }
            }





        }

        println!("vCPU:{id} Finished assigned Job");

    }



}
````

### `src/main.rs`

- 673 bytes; 29 lines; SHA-256 `93121671173fbb18dbdae36612bbc5afd4a4fae792e5f36859f633061531b711`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */

#![allow(
    non_camel_case_types,
    non_upper_case_globals,
    non_snake_case,
    dead_code
)]
mod ZecroVM;
mod io;
mod KVM;
mod utils;
#[allow(unused_imports, dead_code, non_camel_case_types, non_snake_case)]
use std::env;
fn main() {
    let _flags = crate::utils::utils::parse_args();
    

    println!("Hello, world!");
}
```

### `src/utils.rs`

- 2,971 bytes; 113 lines; SHA-256 `7ea6a7faa836f7dda6659b2a31751d002b1a576a0242d777448b9788ed19d294`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */

pub mod utils {
    #[allow(non_camel_case_types,non_snake_case,non_upper_case_globals)]
    use core::panic;

    pub fn DBG_STR(inject: &str) -> String {
        format!(
            "****** DEBUG ******\nFile: {}\nLine: {}\nCol: {}\n{}*******************\n",
            file!(),
            line!(),
            column!(),
            inject
        )
    }


    #[derive(Debug,Clone)]
    pub struct Zecro_conf {
      vcpu_cnt: usize,
      is_smp: bool,
      dirty_log: bool,
      kargs: Vec<String>
    }

    impl Zecro_conf {
      fn new() -> Self{
        Self { vcpu_cnt:1,is_smp:false,dirty_log:false,kargs: Vec::new()}
      }

    }


  pub fn parse_args() -> Zecro_conf{
    let mut ret = Zecro_conf::new();
    let args:Vec<String> = std::env::args().collect();
    let limit = std::thread::available_parallelism().unwrap().get();
    let l = args.len();
    let mut i = 0;
    while i < l{
      match args[i].as_str() {
        "-h" => {
          println!("{:?}\n",USAGE_STR);
          std::process::exit(0);
        },
        "-c" | "--vcpus" => {
          if i+1 < l{
          i += 1;
          let t:usize = args[i].parse().expect("Invalid value passed to the [-c|--vcpus] argument\nExpected: Positive Integer");
          ret.vcpu_cnt = t.clamp(1, limit);
          }else{
            panic!("No args passed for the [-c|--vcpus] flag");
          }
        },
        "--dirty-log" => ret.dirty_log = true,
        "--smp" => ret.is_smp = true,
        "-a" | "--cmdline" => {
        while i < l{
          match &args[i][..]{
            "-c" | "--vcpus" | "--dirty-log" | "--smp" | "-a" | "--cmdline" => {
              break;   
            },
            "-h" => {
            println!("{:?}\n",USAGE_STR);
            std::process::exit(0);           
            }
            _ => {},
          }
          ret.kargs.push(args[i].clone());
          i += 1;
        }
        if i == l-1{
          break;
        }        
        },
        _ => {
          panic!("Unknown argument provided");
        },
      }
      i += 1;
    }
    ret
  }


const USAGE_STR: &str = "\n
Usage: ZecroVizR [OPTIONS]

Options:
  -c, --vcpus <N>    Number of virtual CPUs (default: 1)
      --smp          Enable SMP mode (irqchip + PIT; requires --vcpus >= 2)
      --dirty-log    Enable KVM dirty-page logging
  -a, --cmdline <S>  Kernel command line string
  -h, --help         Show this message
 
Modes:
  (no flags)          single-thread: 1 vCPU, inline run loop
  --vcpus 4           multi-thread:  4 vCPUs, no irqchip
  --vcpus 4 --smp     SMP:           4 vCPUs, in-kernel irqchip + PIT
";



}
```

### `src/ZecroVM/mod.rs`

- 512 bytes; 15 lines; SHA-256 `de6f32c6eea21595495e90f33268e821fe53806ae1055c15f5c13b621560252a`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */
// Just a small change since im migrating rn
//
// 2 more days before come back 
#[allow(non_camel_case_types,non_upper_case_globals,non_snake_case,dead_code)]
mod ZecroVm;
```

### `src/ZecroVM/ZecroVm.rs`

- 556 bytes; 33 lines; SHA-256 `fa7db93b1fed66e197f779a4c6670689b54a50cc26b7a833966d5f9e2810bcf0`.

```rust
/*
 * Copyright (C) 2026 Ihit Rajesh Acharya
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY.
 */

#![allow(non_camel_case_types,non_upper_case_globals,non_snake_case,dead_code)]
pub mod ZecroVR{

#[derive(Debug)]
pub struct ZecroVizR {
   
}


impl ZecroVizR{
 pub fn new() -> Self {
    Self { 

    }
 }



}


}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 3,890 bytes; 150 lines; SHA-256 `43db06874a88332b8d8c3b8d334d8eee75a7fc4d76de03ae32b823a6a6cad5f9`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "ZecroVizR"
version = "0.1.0"
dependencies = [
 "kvm-bindings",
 "kvm-ioctls",
 "libc",
 "vm-memory",
]

[[package]]
name = "bitflags"
version = "1.3.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "bef38d45163c2f1dde094a7dfd33ccf595c92905c8f8f4fdc18d06fb1037718a"

[[package]]
name = "bitflags"
version = "2.11.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "843867be96c8daad0d758b57df9392b6d8d271134fce549de6ce169ff98a92af"

[[package]]
name = "kvm-bindings"
version = "0.7.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "081fbd8164229a990fbf24a1f35d287740db110c2b5d42addf460165f1b0e032"
dependencies = [
 "vmm-sys-util",
]

[[package]]
name = "kvm-ioctls"
version = "0.16.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "9002dff009755414f22b962ec6ae6980b07d6d8b06e5297b1062019d72bd6a8c"
dependencies = [
 "bitflags 2.11.0",
 "kvm-bindings",
 "libc",
 "vmm-sys-util",
]

[[package]]
name = "libc"
version = "0.2.183"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b5b646652bf6661599e1da8901b3b9522896f01e736bad5f723fe7a3a27f899d"

[[package]]
name = "proc-macro2"
version = "1.0.106"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8fd00f0bb2e90d81d1044c2b32617f68fcb9fa3bb7640c23e9c748e53fb30934"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "quote"
version = "1.0.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "41f2619966050689382d2b44f664f4bc593e129785a36d6ee376ddf37259b924"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "syn"
version = "2.0.117"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e665b8803e7b1d2a727f4023456bbbbe74da67099c585258af0ad9c5013b9b99"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "thiserror"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b6aaf5339b578ea85b50e080feb250a3e8ae8cfcdff9a461c9ec2904bc923f52"
dependencies = [
 "thiserror-impl",
]

[[package]]
name = "thiserror-impl"
version = "1.0.69"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4fee6c4efc90059e10f81e6d42c60a18f76588c3d74cb83a0b242a2b6c7504c1"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "unicode-ident"
version = "1.0.24"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e6e4313cd5fcd3dad5cafa179702e2b244f760991f45397d14d4ebf38247da75"

[[package]]
name = "vm-memory"
version = "0.14.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3c3aba5064cc5f6f7740cddc8dae34d2d9a311cac69b60d942af7f3ab8fc49f4"
dependencies = [
 "libc",
 "thiserror",
 "winapi",
]

[[package]]
name = "vmm-sys-util"
version = "0.12.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1d1435039746e20da4f8d507a72ee1b916f7b4b05af7a91c093d2c6561934ede"
dependencies = [
 "bitflags 1.3.2",
 "libc",
]

[[package]]
name = "winapi"
version = "0.3.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "5c839a674fcd7a98952e593242ea400abe93992746761e38641405d28b00f419"
dependencies = [
 "winapi-i686-pc-windows-gnu",
 "winapi-x86_64-pc-windows-gnu",
]

[[package]]
name = "winapi-i686-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ac3b87c63620426dd9b991e5ce0329eff545bccbbb34f3be09ff6fb6ab51b7b6"

[[package]]
name = "winapi-x86_64-pc-windows-gnu"
version = "0.4.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "712e227841d057c1ee1cd2fb22fa7e5a5461ae8e48fa2ca79ec42cfc1931183f"
```
