# Options_Pricing — Project context archive

> Generated 2026-12-18 from `Projects/Options_Pricing`. Complete included text files are embedded below.

## Project metadata

- Name: `Options_Pricing`
- Greek sin: beta
- Era: I — The Primordial Sins
- Sin: Beta
- Subtitle: A Rust command-line calculator for European option prices and Black–Scholes sensitivity measures.
- Description: The project separates the Greek formulas into Greeks.rs and uses libm for error-function and related operations.
- GitHub repository: https://github.com/IhitplayzYT/Options_Pricing
- Technology stack: Rust, Black–Scholes, Options Greeks, libm
- Source directory: `Projects/Options_Pricing/`
- Included readable files: 6 (11,377 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
Options_Pricing/
  .gitignore
  Cargo.lock
  Cargo.toml
  README.md
  src/
  src/Greeks.rs
  src/main.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 38,899 bytes across files.
- `target/` — pruned directory; 19,205,013 bytes across files.

## Dependency and build files

- `Cargo.toml`

## README documentation and usage

### `README.md`

# Black-Scholes Options Pricing Calculator

A Rust implementation of the Black-Scholes model for pricing European call and put options, along with calculation of option Greeks (Delta, Gamma, Vega, Theta, Rho).

## Why This Project

The Black-Scholes model is a foundational mathematical model in financial mathematics used to calculate the theoretical price of European-style options. This implementation provides:

- **Accurate option pricing** using the standard Black-Scholes formula
- **Complete Greeks calculation** for risk management and hedging strategies
- **Efficient computation** using the `libm` crate for mathematical operations
- **Flexible input methods** supporting both command-line arguments and interactive input

## Dependencies

- **libm** (v0.2) - Portable mathematical library for floating-point operations (provides `erfc`, `exp`, `sqrt`, `erf` functions)

## Installation

### Prerequisites

- Rust toolchain (1.0 or later)
- Cargo (comes with Rust)

### Build

```bash
cargo build --release
```

The executable will be available at `target/release/Black_Scholes`.

## Usage

### Command-Line Arguments

Provide the 5 required parameters as command-line arguments:

```bash
cargo run -- <CMP> <SP> <T_exp> <rfr> <vol>
```

Or using the built executable:

```bash
./target/release/Black_Scholes <CMP> <SP> <T_exp> <rfr> <vol>
```

**Parameters:**
- `CMP` - Current Market Price (S) - the current price of the underlying asset
- `SP` - Strike Price (K) - the price at which the option can be exercised
- `T_exp` - Time to Expiration (T) - time until option expiration in years
- `rfr` - Risk-Free Rate (r) - the risk-free interest rate (as decimal, e.g., 0.05 for 5%)
- `vol` - Volatility (σ) - the volatility of the underlying asset (as decimal, e.g., 0.2 for 20%)

### Interactive Input

If no arguments are provided, the program will prompt for input interactively:

```bash
cargo run
```

Then enter each parameter when prompted:
1. Current Market Price (CMP)
2. Strike Price (SP)
3. Expiration date (T_exp)
4. Risk-Free-Return rate (rfr)
5. Volatility (vol)

## Output

The program outputs:

- **Call Price** - theoretical price of a European call option
- **Put Price** - theoretical price of a European put option
- **Greeks** - sensitivity measures for both call and put options:
  - **Delta** - sensitivity to underlying price changes
  - **Gamma** - sensitivity of delta to underlying price changes
  - **Vega** - sensitivity to volatility changes
  - **Theta** - sensitivity to time decay
  - **Rho** - sensitivity to interest rate changes

Output is color-coded: green for call values, red for put values, and yellow for Greeks that are the same for both (Gamma and Vega).

## Examples

### Example 1: At-the-money option

```bash
cargo run -- 100 100 1 0.05 0.2
```

Output:
```
----Black Scholes----
CALL: 10.45
PUT : 5.57
Greeks:	   Call       Put
   Delta: 0.60    -0.40
   Gamma:       0.02   
   Vega :       37.55   
   Theta: -3.82    -1.94
   Rho  : 49.76    -24.78
---------------------
```

### Example 2: Deep in-the-money call

```bash
cargo run -- 120 100 0.5 0.04 0.25
```

### Example 3: Out-of-the-money put

```bash
cargo run -- 95 100 0.25 0.03 0.15
```

## Mathematical Background

### Black-Scholes Formula

**Call Option:**
```
C = S * N(d1) - K * e^(-r*T) * N(d2)
```

**Put Option:**
```
P = K * e^(-r*T) * N(-d2) - S * N(-d1)
```

Where:
```
d1 = (ln(S/K) + (r + σ²/2) * T) / (σ * √T)
d2 = d1 - σ * √T
```

### Greeks Formulas

| Greek | Call | Put |
|-------|------|-----|
| Delta | N(d1) | N(d1) - 1 |
| Gamma | φ(d1) / (S * σ * √T) | Same as call |
| Vega | S * φ(d1) * √T / 100 | Same as call |
| Theta | -(S * φ(d1) * σ) / (2√T) - r*K*e^(-rT)*N(d2) | -(S * φ(d1) * σ) / (2√T) + r*K*e^(-rT)*N(-d2) |
| Rho | K * T * e^(-rT) * N(d2) | -K * T * e^(-rT) * N(-d2) |

Where φ(d1) is the standard normal probability density function.

## Project Structure

```
Options_Pricing/
├── Cargo.toml          # Project configuration and dependencies
├── Cargo.lock          # Dependency lock file
├── src/
│   ├── main.rs         # Main program with Black-Scholes implementation
│   └── Greeks.rs       # Greeks calculation functions
└── README.md           # This file
```

## License

This project is provided as-is for educational and financial modeling purposes.

## Disclaimer

This software is for educational purposes only. The Black-Scholes model has assumptions (constant volatility, efficient markets, no dividends, etc.) that may not reflect real-world conditions. Always consult with a qualified financial advisor before making trading decisions.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 374 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/Greeks.rs`
- 22: `pub fn Delta(N_d1:f64) -> (f64,f64){`
- 26: `pub fn phi(x:f64) -> f64{`
- 31: `pub fn Gamma(phi_d1:f64,CMP:f64,vol:f64,t_exp:f64) -> f64{`
- 35: `pub fn Vega(phi_d1:f64,CMP:f64,t_exp:f64) -> f64{`
- 39: `pub fn Theta(phi_d1:f64,N_d2:f64,CMP:f64,SP:f64,vol:f64,rfr:f64,t_exp:f64) -> (f64,f64) {`
- 44: `fn _theta_p1(phi_d1:f64,CMP:f64,vol:f64,t_exp:f64) -> f64{`
- 48: `pub fn Rho(SP:f64,T:f64,rfr:f64,N_d2:f64) -> (f64,f64){`

### `src/main.rs`
- 2: `mod Greeks;`
- 10: `fn get_args() -> [f64;5]{`
- 41: `struct s_Greeks{`
- 49: `struct API{`
- 55: `pub fn calc_call_put(CMP:f64,SP:f64,T_exp:f64,Rfr:f64,d1:f64,d2:f64) -> (f64,f64){`
- 59: `pub fn Black_Scholes(ar:[f64;5]) -> (f64,f64) {`
- 66: `impl API {`
- 67: `pub fn new(CMP:f64,SP:f64,T_exp:f64,Rfr:f64,Vol:f64) -> Self{`
- 81: `impl Display for API{`
- 82: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 89: `impl s_Greeks {`
- 90: `pub fn new(CMP:f64,SP:f64,t_exp:f64,rfr:f64,vol:f64,N_d1:f64,N_d2:f64,phi_d1:f64) -> Self{`
- 106: `fn greeks(CMP:f64,SP:f64,t_exp:f64,rfr:f64,vol:f64,d2:f64,N_d1:f64,phi_d1:f64) -> HashMap<String,(f64,f64)> {`
- 118: `fn D1(cmp:f64,sp:f64,t_exp:f64,rfr:f64,vol:f64) -> f64{`
- 124: `fn D2(d1:f64,t_exp:f64,vol:f64) -> f64{`
- 128: `fn N(d:f64) -> f64{`
- 132: `fn main(){`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 8 bytes; 1 lines; SHA-256 `44c92e3a70ad3307b7056871c2bdb096d8bfa9373f5bf06a79bb6324a20ff2fb`.

```text
/target
```

### `Cargo.toml`

- 96 bytes; 7 lines; SHA-256 `ef2bb1f454207fe74872ce5de7b924ca63e28756425c0751ef10116dd0829c9f`.

```toml
[package]
name = "Black_Scholes"
version = "0.1.0"
edition = "2024"

[dependencies]
libm = "0.2"
```

### `README.md`

- 4,676 bytes; 170 lines; SHA-256 `b4ffcd23259d761909133922516ba28afe1020489bea9f2d2a7dde1a0d8ba6c2`.

````md
# Black-Scholes Options Pricing Calculator

A Rust implementation of the Black-Scholes model for pricing European call and put options, along with calculation of option Greeks (Delta, Gamma, Vega, Theta, Rho).

## Why This Project

The Black-Scholes model is a foundational mathematical model in financial mathematics used to calculate the theoretical price of European-style options. This implementation provides:

- **Accurate option pricing** using the standard Black-Scholes formula
- **Complete Greeks calculation** for risk management and hedging strategies
- **Efficient computation** using the `libm` crate for mathematical operations
- **Flexible input methods** supporting both command-line arguments and interactive input

## Dependencies

- **libm** (v0.2) - Portable mathematical library for floating-point operations (provides `erfc`, `exp`, `sqrt`, `erf` functions)

## Installation

### Prerequisites

- Rust toolchain (1.0 or later)
- Cargo (comes with Rust)

### Build

```bash
cargo build --release
```

The executable will be available at `target/release/Black_Scholes`.

## Usage

### Command-Line Arguments

Provide the 5 required parameters as command-line arguments:

```bash
cargo run -- <CMP> <SP> <T_exp> <rfr> <vol>
```

Or using the built executable:

```bash
./target/release/Black_Scholes <CMP> <SP> <T_exp> <rfr> <vol>
```

**Parameters:**
- `CMP` - Current Market Price (S) - the current price of the underlying asset
- `SP` - Strike Price (K) - the price at which the option can be exercised
- `T_exp` - Time to Expiration (T) - time until option expiration in years
- `rfr` - Risk-Free Rate (r) - the risk-free interest rate (as decimal, e.g., 0.05 for 5%)
- `vol` - Volatility (σ) - the volatility of the underlying asset (as decimal, e.g., 0.2 for 20%)

### Interactive Input

If no arguments are provided, the program will prompt for input interactively:

```bash
cargo run
```

Then enter each parameter when prompted:
1. Current Market Price (CMP)
2. Strike Price (SP)
3. Expiration date (T_exp)
4. Risk-Free-Return rate (rfr)
5. Volatility (vol)

## Output

The program outputs:

- **Call Price** - theoretical price of a European call option
- **Put Price** - theoretical price of a European put option
- **Greeks** - sensitivity measures for both call and put options:
  - **Delta** - sensitivity to underlying price changes
  - **Gamma** - sensitivity of delta to underlying price changes
  - **Vega** - sensitivity to volatility changes
  - **Theta** - sensitivity to time decay
  - **Rho** - sensitivity to interest rate changes

Output is color-coded: green for call values, red for put values, and yellow for Greeks that are the same for both (Gamma and Vega).

## Examples

### Example 1: At-the-money option

```bash
cargo run -- 100 100 1 0.05 0.2
```

Output:
```
----Black Scholes----
CALL: 10.45
PUT : 5.57
Greeks:	   Call       Put
   Delta: 0.60    -0.40
   Gamma:       0.02   
   Vega :       37.55   
   Theta: -3.82    -1.94
   Rho  : 49.76    -24.78
---------------------
```

### Example 2: Deep in-the-money call

```bash
cargo run -- 120 100 0.5 0.04 0.25
```

### Example 3: Out-of-the-money put

```bash
cargo run -- 95 100 0.25 0.03 0.15
```

## Mathematical Background

### Black-Scholes Formula

**Call Option:**
```
C = S * N(d1) - K * e^(-r*T) * N(d2)
```

**Put Option:**
```
P = K * e^(-r*T) * N(-d2) - S * N(-d1)
```

Where:
```
d1 = (ln(S/K) + (r + σ²/2) * T) / (σ * √T)
d2 = d1 - σ * √T
```

### Greeks Formulas

| Greek | Call | Put |
|-------|------|-----|
| Delta | N(d1) | N(d1) - 1 |
| Gamma | φ(d1) / (S * σ * √T) | Same as call |
| Vega | S * φ(d1) * √T / 100 | Same as call |
| Theta | -(S * φ(d1) * σ) / (2√T) - r*K*e^(-rT)*N(d2) | -(S * φ(d1) * σ) / (2√T) + r*K*e^(-rT)*N(-d2) |
| Rho | K * T * e^(-rT) * N(d2) | -K * T * e^(-rT) * N(-d2) |

Where φ(d1) is the standard normal probability density function.

## Project Structure

```
Options_Pricing/
├── Cargo.toml          # Project configuration and dependencies
├── Cargo.lock          # Dependency lock file
├── src/
│   ├── main.rs         # Main program with Black-Scholes implementation
│   └── Greeks.rs       # Greeks calculation functions
└── README.md           # This file
```

## License

This project is provided as-is for educational and financial modeling purposes.

## Disclaimer

This software is for educational purposes only. The Black-Scholes model has assumptions (constant volatility, efficient markets, no dividends, etc.) that may not reflect real-world conditions. Always consult with a qualified financial advisor before making trading decisions.
````

### `src/Greeks.rs`

- 1,634 bytes; 62 lines; SHA-256 `52761e6d56506a1cbf0abf74cfaa178335ad08ecc4a65c875614311837355a32`.

```rust
#![allow(unused_imports,non_snake_case,non_camel_case_types,dead_code)]
use core::f64;

use libm::{exp, sqrt,erfc,erf};

/*
    CMP -> S
    rfr -> r
    t_exp -> T
    vol -> σ
    K -> SP
*/

/* 
    d1 = (ln(CMP/SP) + (rfr + vol ^ 2/2) * T_exp) / vol * T_exp ^ 0.5
    d2 = d1 - vol * T_exp ^ 0.5
    Call = CMP * N(d1) - SP * e^(-rfr * T_exp ) * N(d2)
    Put = SP * e^(-rfr * T_exp ) * N(-d2) - CMP * N(-d1)
*/


pub fn Delta(N_d1:f64) -> (f64,f64){
(N_d1,(N_d1 - 1.0_f64))
}

pub fn phi(x:f64) -> f64{
    (-x.powi(2)/2.0).exp() / (2.0 * f64::consts::PI).sqrt()
}


pub fn Gamma(phi_d1:f64,CMP:f64,vol:f64,t_exp:f64) -> f64{
phi_d1 / (CMP * vol * sqrt(t_exp))
}

pub fn Vega(phi_d1:f64,CMP:f64,t_exp:f64) -> f64{
(phi_d1 * CMP * sqrt(t_exp)) / 100.0_f64
}

pub fn Theta(phi_d1:f64,N_d2:f64,CMP:f64,SP:f64,vol:f64,rfr:f64,t_exp:f64) -> (f64,f64) {
let p1 = _theta_p1(phi_d1,CMP,vol,t_exp);
(p1 - (rfr * SP * exp(-1.0 * rfr * t_exp) * N_d2),p1 + (rfr * SP * exp(-1.0 * rfr * t_exp) * (1.0 - N_d2)))
}

fn _theta_p1(phi_d1:f64,CMP:f64,vol:f64,t_exp:f64) -> f64{
-1.0 * ((CMP * phi_d1 * vol) / (2.0 * t_exp.sqrt())) 
}

pub fn Rho(SP:f64,T:f64,rfr:f64,N_d2:f64) -> (f64,f64){
(
SP * T * exp(-1.0 * rfr * T) * N_d2,
-1.0 * SP * T * exp(-1.0 * rfr * T) * (1.0 - N_d2)
)
}


// GREEK |  Call  |  Put 
// Delta | N(d1) | N(d1) - 1
// Gamma | N(d1)/(CMP * vol * sqrt(T))
// Vega |  CMP * N'(d1) * sqrt(T)
// Theta | - (CMP * N(d1) * vol)/(2 * sqrt(T)) - (rfr * SP * e^(-r * T) * N(d2))  |  - (CMP * N(d1) * vol)/(2 * sqrt(T)) + (rfr * SP * e^(-r * T) * N(-d2))  
// Rho |  SP * T * e^(-r * T) * N(d2) |  - SP * T * e^(-r * T) * N(-d2)

```

### `src/main.rs`

- 4,589 bytes; 154 lines; SHA-256 `f58d86cc4e1f84ae5a38c1079501b23332deebf52c6f97ddfca6305b93aab781`.

```rust
#![allow(unused_imports,non_snake_case,non_camel_case_types,dead_code)]
mod Greeks;
use std::{collections::HashMap, f64::consts::E, io};
use libm::{erfc};
use std::fmt::Display;
use std::fmt;

use crate::Greeks::phi;

fn get_args() -> [f64;5]{
let mut buff = String::from("");
let msg = "Invalid!";
io::stdin().read_line(& mut buff).expect(msg);
let CMP = buff.trim().parse().expect("Input Current Market Price(CMP)\n");
buff.clear();
io::stdin().read_line(& mut buff).expect(msg);
let SP = buff.trim().parse().expect("Input Strike Price(SP)\n");
buff.clear();
io::stdin().read_line(& mut buff).expect(msg);
let T_Exp = buff.trim().parse().expect("Input Expiration date\n");
buff.clear();
io::stdin().read_line(& mut buff).expect(msg);
let rfr = buff.trim().parse().expect("Input Risk-Free-Return rate\n");
buff.clear();
io::stdin().read_line(& mut buff).expect(msg);
let vol = buff.trim().parse().expect("Input Volatility\n");
buff.clear();
return [CMP,SP,T_Exp,rfr,vol];
}



/*
    CMP -> S
    rfr -> r
    t_exp -> T
    vol -> σ
    K -> SP
*/

struct s_Greeks{
delta: (f64,f64),
gamma: f64,
vega: f64,
theta: (f64,f64),
rho: (f64,f64),
}

struct API{
call_price:f64,
put_price:f64,
Greeks:s_Greeks
}

pub fn calc_call_put(CMP:f64,SP:f64,T_exp:f64,Rfr:f64,d1:f64,d2:f64) -> (f64,f64){
(((CMP * N(d1)) - (SP * E.powf(-Rfr * T_exp ) * N(d2))) , ((SP * E.powf(-Rfr * T_exp) * N(-d2)) - (CMP * N(-d1))))
}

pub fn Black_Scholes(ar:[f64;5]) -> (f64,f64) {
let [CMP,SP,T_exp,Rfr,Vol]  = ar;
let d1 = D1(CMP,SP,T_exp,Rfr,Vol);
let d2 = D2(d1,T_exp,Vol);
(((CMP * N(d1)) - (SP * E.powf(-Rfr * T_exp ) * N(d2))) , ((SP * E.powf(-Rfr * T_exp) * N(-d2)) - (CMP * N(-d1))))
}

impl API {
pub fn new(CMP:f64,SP:f64,T_exp:f64,Rfr:f64,Vol:f64) -> Self{
let d1 = D1(CMP, SP, T_exp, Rfr, Vol);
let d2 = D2(d1, T_exp, Vol);
let (call_price,put_price) = calc_call_put(CMP, SP, T_exp, Rfr, d1, d2);
let (N_d1,N_d2,phi_d1) = (N(d1),N(d2),phi(d1));

Self{
    call_price,
    put_price,
    Greeks: s_Greeks::new(CMP,SP,T_exp,Rfr,Vol,N_d1,N_d2,phi_d1),
}
}
}

impl Display for API{
     fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f,"----Black Scholes----\n\x1b[92mCALL\x1b[0m: {:.4}\n\x1b[91mPUT\x1b[0m : {:.4}\nGreeks:\t   \x1b[92mCall\x1b[0m       \x1b[91mPut\x1b[0m\n   Delta: \x1b[92m{:.4}\x1b[0m    \x1b[91m{:.4}\x1b[0m\n   Gamma:       \x1b[93m{:.4}\x1b[0m   \n   Vega :       \x1b[93m{:.4}\x1b[0m   \n   Theta: \x1b[92m{:.4}\x1b[0m    \x1b[91m{:.4}\x1b[0m\n   Rho  : \x1b[92m{:.4}\x1b[0m    \x1b[91m{:.4}\x1b[0m\n---------------------\n",
        self.call_price,self.put_price,self.Greeks.delta.0,self.Greeks.delta.1,self.Greeks.gamma,self.Greeks.vega,self.Greeks.theta.0,self.Greeks.theta.1,self.Greeks.rho.0,self.Greeks.rho.1)
    }   
}


impl s_Greeks {
pub fn new(CMP:f64,SP:f64,t_exp:f64,rfr:f64,vol:f64,N_d1:f64,N_d2:f64,phi_d1:f64) -> Self{
Self{
delta: Greeks::Delta(N_d1),
gamma: Greeks::Gamma(phi_d1,CMP,vol,t_exp),
vega:  Greeks::Vega(phi_d1, CMP, t_exp),
theta: Greeks::Theta(phi_d1, N_d2, CMP, SP, vol, rfr, t_exp),
rho: Greeks::Rho(SP, t_exp, rfr, N_d2)
}
}


}


// Greeks returned as a map
// Each tuple will have 2 elems the 1st is call the 2nd elem will be for put
fn greeks(CMP:f64,SP:f64,t_exp:f64,rfr:f64,vol:f64,d2:f64,N_d1:f64,phi_d1:f64) -> HashMap<String,(f64,f64)> {
let mut greeks:HashMap<String,(f64,f64)> = HashMap::new();
greeks.insert("delta".to_string(),Greeks::Delta(N_d1));
let mut t = Greeks::Gamma(phi_d1,CMP,vol,t_exp);
greeks.insert("gamma".to_string(),(t,t));
t = Greeks::Vega(phi_d1, CMP, t_exp);
greeks.insert("vega".to_string(),(t,t));
greeks.insert("theta".to_string(),Greeks::Theta(N_d1, d2, CMP, SP, vol, rfr, t_exp));
greeks.insert("rho".to_string(),Greeks::Rho(SP, t_exp, rfr, d2));
return greeks;
}

fn D1(cmp:f64,sp:f64,t_exp:f64,rfr:f64,vol:f64) -> f64{
let p = cmp/sp;
let q = (rfr + (vol.powi(2)/2.0)) * t_exp;
(p.ln() + q)/ (vol * t_exp.sqrt())
}

fn D2(d1:f64,t_exp:f64,vol:f64) -> f64{
d1 - vol * t_exp.sqrt()
}

fn N(d:f64) -> f64{
0.5 * erfc(-d/2.0_f64.sqrt())
}

fn main(){
let args:Vec<String> = std::env::args().collect();
let [CMP,SP,T_exp,Rfr,Vol];
println!("{}",args.len());
if args.len() != 6 {
println!("Input CMP,SP,T_exp,rfr and volatility\n");
[CMP,SP,T_exp,Rfr,Vol] = get_args();
}
else{
[CMP,SP,T_exp,Rfr,Vol] = [
args[1].parse().expect("Invalid float"),
args[2].parse().expect("Invalid float"),
args[3].parse().expect("Invalid float"),
args[4].parse().expect("Invalid float"),
args[5].parse().expect("Invalid float"),
];
}
let ret = API::new(CMP, SP, T_exp, Rfr, Vol);
println!("{ret}");
}



```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 374 bytes; 16 lines; SHA-256 `dec469e9f9b8b84742baa8edb57895ec21b53f3f19f867b0893a482704b34f6e`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "Black_Scholes"
version = "0.1.0"
dependencies = [
 "libm",
]

[[package]]
name = "libm"
version = "0.2.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9fbbcab51052fe104eb5e5d351cf728d30a5be1fe14d9be8a3b097481fb97de"
```
