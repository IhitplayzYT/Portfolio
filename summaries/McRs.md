# McRs — Project context archive

> Generated 2026-12-18 from `Projects/McRs`. Complete included text files are embedded below.

## Project metadata

- Name: `McRs`
- Greek sin: gamma
- Era: I — The Primordial Sins
- Sin: Gamma
- Subtitle: A Rust procedural-macro crate exploring compile-time type metadata and generated struct accessors.
- Description: A Rust procedural-macro crate exploring compile-time type metadata and generated struct accessors.
- GitHub repository: https://github.com/IhitplayzYT/McRs
- Technology stack: Rust, Procedural Macros, syn, quote, proc-macro2
- Source directory: `Projects/McRs/`
- Included readable files: 4 (5,956 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
McRs/
  .gitignore
  Cargo.lock
  Cargo.toml
  src/
  src/lib.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 32,376 bytes across files.
- `target/` — pruned directory; 8,105,194 bytes across files.

## Dependency and build files

- `Cargo.toml`

## README documentation and usage

No README found. Refer to archived manifests and source.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 1,110 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/lib.rs`
- 10: `fn impl_meta(ast: DeriveInput) -> TokenStream{`
- 38: `impl StructMetaData for #ast_name{`
- 39: `fn name(&self) -> &'static str{`
- 43: `fn members(&self) -> &[&'static str]{`
- 47: `fn member_types(&self) -> &[&'static str]{`
- 51: `fn member_map(&self) -> &[(&'static str,&;static str)]{`
- 62: `pub fn struct_meta(strm: TokenStream) -> TokenStream{`
- 64: `impl_meta(ast)`
- 70: `pub fn TYPE(input: TokenStream) -> TokenStream {`
- 89: `struct Attrib_macro_param{`
- 93: `impl syn::parse::Parse for Attrib_macro_param{`
- 94: `fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {`
- 111: `pub fn generate_getter_setters(_attr: TokenStream,body: TokenStream) -> TokenStream{`
- 116: `fn handle_dip_get_set(dip: DeriveInput) -> TokenStream{`
- 149: `impl #ident_s {`
- 158: `fn validate_body(attrs: TokenStream,body: TokenStream) -> TokenStream{`
- 165: `fn validate_body(strm: ItemFn,limits: Attrib_macro_param) -> TokenStream{`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 8 bytes; 1 lines; SHA-256 `44c92e3a70ad3307b7056871c2bdb096d8bfa9373f5bf06a79bb6324a20ff2fb`.

```text
/target
```

### `Cargo.toml`

- 174 bytes; 12 lines; SHA-256 `ba135053bfa10af6ac747843cb25fc56275e240e87e0cdfe6a6643277dfddaee`.

```toml
[package]
name = "McRs"
version = "0.1.0"
edition = "2024"

[lib]
proc-macro = true

[dependencies]
syn = { version = "2", features = ["full"] }
quote = "1"
proc-macro2 = "1"
```

### `src/lib.rs`

- 4,664 bytes; 181 lines; SHA-256 `ea19fa9d4cf008732de50dc6097e68d36e2e384c0a3e2e93f9c129c17dd703b2`.

```rust
use core::sync;
use std::collections::HashMap;
use std::sync;

use proc_macro::{TokenStream};
use quote::{ToTokens, format_ident};
use syn::{Data, DataStruct, DeriveInput, Expr, Ident, ItemFn, Stmt, Type, parse};
use syn::{parse_macro_input, LitStr};

fn impl_meta(ast: DeriveInput) -> TokenStream{
    let ast_name = &ast.ident;
    let name = ast_name.to_string();
    let mut dtypes: Vec<String> = vec![];
    let mut members = vec![];
    match ast.data{
        Data::Struct(m) => {
            m.fields.iter().for_each(|x| {
                let nm = x.ident.as_ref().map(|x| x.to_string()).unwrap_or_default();
                members.push(nm);
                dtypes.push(x.ty.to_token_stream().to_string());
            });
        }
        Data::Enum(m) => {
            m.variants.iter().for_each(|x|{
                
            });
        }
        Data::Union(m) => {}
    };

let entries = dtypes.iter().zip(members.iter()).map(|(dtype, attrib)| {
    quote::quote! {
        (#dtype, #attrib)
    }
});

    quote::quote! {
        impl StructMetaData for #ast_name{
            fn name(&self) -> &'static str{
                #name
            }

            fn members(&self) -> &[&'static str]{
                &[#(#members),*]
            }

            fn member_types(&self) -> &[&'static str]{
                &[#(#dtypes),*]
            }

            fn member_map(&self) -> &[(&'static str,&;static str)]{
                &[#(#entries),*]
            }
        }
        
    }.into()
}



#[proc_macro_derive(StructMetaData)]
pub fn struct_meta(strm: TokenStream) -> TokenStream{
    let ast = syn::parse::<DeriveInput>(strm).unwrap();
    impl_meta(ast)
}



#[proc_macro]
pub fn TYPE(input: TokenStream) -> TokenStream {
    let ty: Type = match syn::parse_str(&parse_macro_input!(input as LitStr).value()) {
        Ok(ty) => ty,
        Err(e) => return e.to_compile_error().into(),
    };

    quote::quote! {
        #ty
    }.into()
}

macro_rules! time {
    ($x:expr) => { 
        let st = time.now();
        $x
        time.now() - st
    };
}

struct Attrib_macro_param{
    attribs: HashMap<String,Expr>
}

impl syn::parse::Parse for Attrib_macro_param{
    fn parse(input: syn::parse::ParseStream) -> syn::Result<Self> {
        let mut ret = HashMap::new();
        while !input.is_empty(){
            let k: Ident = input.parse()?;
            input.parse::<syn::Token![=]>()?;
            let v: Expr = input.parse()?;
            ret.insert(k.to_string(), v);
            if input.peek(syn::Token![,]) {
                input.parse::<syn::Token![,]>()?;
            }
        }
        Ok(Attrib_macro_param { attribs: ret })
    }
}


#[proc_macro_attribute]
pub fn generate_getter_setters(_attr: TokenStream,body: TokenStream) -> TokenStream{
    let dip = parse_macro_input!(body as DeriveInput);
    handle_dip_get_set(dip)
}

fn handle_dip_get_set(dip: DeriveInput) -> TokenStream{
    let ident = dip.ident;
    let ident_s = ident.to_string();    
    let mut dtypes: Vec<String> = vec![];
    let mut members = vec![];
    match dip.data{
        Data::Struct(m) => {
            m.fields.iter().for_each(|x| {
                let nm = x.ident.as_ref().map(|x| x.to_string()).unwrap_or_default();
                members.push(nm);
                dtypes.push(x.ty.to_token_stream().to_string());
            });
        }
        Data::Enum(m) => {panic!("Enums not supported for getter setter generation")}
        Data::Union(m) => {panic!("Enums not supported for getter setter generation")}
    };

    let functions = members.iter().zip(dtypes.iter()).map(|(member, ret)| {
            let getter = format_ident!("get_{}", member);
            let setter = format_ident!("set_{}", member);

            quote::quote! {
                fn #getter(&self) -> #ret {
                    self.#member
                }

                fn #setter(&mut self,v: #ret){
                    self.#member = #ret
                }
            }
        });

    quote::quote! {
        impl #ident_s {
            #(#functions)*
        }
    }.into()
}



#[proc_macro_attribute]
fn validate_body(attrs: TokenStream,body: TokenStream) -> TokenStream{
    let args = parse_macro_input!(attrs as Attrib_macro_param);
    let body = parse_macro_input!(body as ItemFn);
    validate_body(body,args);
}


fn validate_body(strm: ItemFn,limits: Attrib_macro_param) -> TokenStream{
    strm.block.stmts.iter().for_each(|x|{
        match x{
            Stmt::Local(x) =>{
                
                if let Some(init) = x.init{
                    init.expr
                }
            }
        }
    });


}



```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 1,110 bytes; 47 lines; SHA-256 `0d6be2fbcf5219694df619c54305547305de26de1f3e243f1d3e3c7acdc923d5`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "McRs"
version = "0.1.0"
dependencies = [
 "proc-macro2",
 "quote",
 "syn",
]

[[package]]
name = "proc-macro2"
version = "1.0.107"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "985e7ec9bb745e6ce6535b544d84d6cd6f7ad8bd711c398938ae983b91a766d9"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "quote"
version = "1.0.47"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1fbf4db142a473a8d80c26bbf18454ed458bf8d26c8219c331daecfdbd079001"
dependencies = [
 "proc-macro2",
]

[[package]]
name = "syn"
version = "2.0.119"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "872831b642d1a07999a962a351ed35b955ea2cfc8f3862091e2a240a84f17297"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "unicode-ident"
version = "1.0.26"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d245f478577f809a851594d02313b640fb437e0bb33866753cff937863096954"
```
