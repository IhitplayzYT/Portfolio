# TZoR — Project context archive

> Generated 2026-12-18 from `Projects/TZoR`. Complete included text files are embedded below.

## Project metadata

- Name: `TZoR`
- Greek sin: phi
- Era: IV — The Sins of the Finality
- Sin: Phi
- Subtitle: A Rust tensor library with strided views, typed operations, reverse-mode autograd, parallel CPU work, and optional CUDA storage.
- Description: TZoR provides generic Tensor<T> values over shared CPU or optional CUDA storage, with shape/stride/offset layouts, broadcasting, views, indexing, elementwise arithmetic, statistics, linear algebra, image convolution and pooling, normalization, and a reverse-mode Comp<T> graph for floating point tensors. Rayon-backed helpers are optional, and a sibling Utilities crate supplies devices, deterministic random generation, marker traits, and a small logger. Seven repository guides cover the current modules; the live reference indexes 657 source-declared public API items across TZoR and Utilities.
- GitHub repository: https://github.com/IhitplayzYT/TZoR
- Technology stack: Rust 2024, Generic Tensors, Reverse-Mode Autograd, Rayon, CUDA / cudarc, Utilities
- Source directory: `Projects/TZoR/`
- Included readable files: 33 (308,668 bytes)
- Excluded paths/assets: 0 (0 bytes)

## Directory and file inventory

```text
TZoR/
  .gitignore
  Cargo.lock
  Cargo.toml
  docs/
  docs/autograd.md
  docs/dtype.md
  docs/layout.md
  docs/storage.md
  docs/support-modules.md
  docs/tensor-and-ops.md
  docs/utilities.md
  LICENSE
  README.md
  src/
  src/autograd.rs
  src/cuda/
  src/cuda/kernels.rs
  src/cuda/mod.rs
  src/display.rs
  src/dtype.rs
  src/error.rs
  src/layout.rs
  src/lib.rs
  src/ops_elementwise.rs
  src/ops_linalg.rs
  src/ops_stats.rs
  src/par.rs
  src/storage.rs
  src/tensor.rs
  Utilities/
  Utilities/Cargo.toml
  Utilities/src/
  Utilities/src/device.rs
  Utilities/src/lib.rs
  Utilities/src/logger.rs
  Utilities/src/misc.rs
  Utilities/src/pipelines.rs
  Utilities/src/random.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 67,605,302 bytes across files.
- `target/` — pruned directory; 102,196,428 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Utilities/Cargo.toml`

## README documentation and usage

### `README.md`

# TZoR 

`TZoR` is a Rust tensor library with typed numeric elements, strided views, CPU operations, optional parallel execution and optional CUDA support. The repository also contains a small companion crate named `Utilities`.

This README is the entry point. Detailed API references and examples live in the module guides:

| Guide | Contents |
| --- | --- |
| [Dtypes](docs/dtype.md) | Supported element types and numeric traits |
| [Tensor and tensor operations](docs/tensor-and-ops.md) | Construction, data access, views, indexing, arithmetic, reductions, linear algebra and neural network operations |
| [Storage](docs/storage.md) | CPU/CUDA storage, device transfers and pointers |
| [Layout](docs/layout.md) | Shape, strides, offsets, views, broadcasting and iteration |
| [Autograd](docs/autograd.md) | Computational graphs, gradients, differentiable operations and optimization |
| [Utilities](docs/utilities.md) | Device descriptors, random generator, logging, marker traits and utility contracts |
| [Support modules](docs/support-modules.md) | Errors, display formatting, parallel helpers and the low-level CUDA backend |

## Install
Add it to a Rust project by path:

```toml
[dependencies]
TZoR = { path = "/path/to/TZoR" }
```

For a project inside this repository, a relative path works as well:

```toml
[dependencies]
TZoR = { path = "../TZoR" }
```

The crate is named `TZoR` in Cargo and imported as `TZoR` in Rust. It re-exports modules rather than defining a prelude, so import the APIs you use:

```rust
use TZoR::{autograd::Comp, tensor::Tensor};
```

### Features

The default feature set enables `parallel` and `cuda`.

| Feature | Effect |
| --- | --- |
| `parallel` | Enables Rayon-backed parallel operations |
| `cuda` | Enables CUDA storage and kernels through `cudarc` |

To build without default features, for example for a CPU-only application:

```toml
[dependencies]
TZoR = { path = "/path/to/TZoR", default-features = false }
```

Enable only parallel CPU operations with:

```toml
TZoR = { path = "/path/to/TZoR", default-features = false, features = ["parallel"] }
```

CUDA is an optional feature, but it is enabled by default in this package. CUDA runtime, driver, and compiler availability depend on the system and the selected `cudarc` configuration. Disable default features when CUDA is unavailable. See [Storage](docs/storage.md) for device behavior and transfer examples.

## First example

```rust
use TZoR::tensor::Tensor;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let a = Tensor::<f32>::from_2d(vec![vec![1.0, 2.0], vec![3.0, 4.0]])?;
    let b = Tensor::<f32>::from_2d(vec![vec![1.0, 1.0], vec![1.0, 1.0]])?;
    let sum = a.add(&b)?;

    println!("shape: {:?}", sum.shape());
    println!("values: {:?}", sum.to_vec()?);
    println!("total: {}", sum.sum_all()?);
    Ok(())
}
```

Operations that may fail return `TZoR::error::TensorError` through the crate's `Result`/`TensorResult` aliases. Use `?` to propagate shape, dimension, device, unsupported-operation, and CUDA errors. Some convenience constructors and explicitly unchecked helpers may panic; their behavior is documented in the relevant guide.

## Common workflows

- Create tensors with `Tensor::from_vec`, `from_1d`/`from_2d`/`from_3d`, `scalar`, `zeros`, `ones`, `arange`, or `from_fn`.
- Inspect metadata with `shape`, `strides`, `ndim`, `numel`, `dtype`, `device`, and `is_contiguous`.
- Convert data to host values with `to_vec` or extract one value with `item`.
- Use tensor methods for elementwise operations, shape transformations, indexing, reductions and linear algebra. Full method catalogs are in [Tensor and tensor operations](docs/tensor-and-ops.md).
- For gradients, wrap floating point tensors in `Comp`, build a graph, call `backward`, and read `grad`; see [Autograd](docs/autograd.md).

## Repository map

```text
src/                 Main tensor crate
  dtype.rs           Element and floating-point traits
  tensor.rs          Tensor representation and constructors/views
  storage.rs         Backing storage
  layout.rs          Shape, stride, offset and iteration logic
  ops_elementwise.rs Elementwise operations and activations
  ops_stats.rs       Reductions and statistical operations
  ops_linalg.rs      Linear algebra and neural network kernels
  autograd.rs        Reverse-mode automatic differentiation
Utilities/           Companion utility crate
docs/                 Detailed module guides
```

The guides describe the current public API implemented in this repository. For code-level details, the source modules above are the authoritative reference.

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `Cargo.lock` — generated data or dependency lockfile; 12,135 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/autograd.rs`
- 8: `fn join<A: Send, B: Send>(a: impl FnOnce() -> A + Send, b: impl FnOnce() -> B + Send) -> (A, B) { rayon::join(a, b) }`
- 10: `fn join<A, B>(a: impl FnOnce() -> A, b: impl FnOnce() -> B) -> (A, B) { (a(), b()) }`
- 12: `static NEXT_ID: AtomicUsize = AtomicUsize::new(0);`
- 15: `struct GradGuard(bool);`
- 17: `impl Drop for GradGuard {`
- 18: `fn drop(&mut self) {`
- 24: `pub fn is_grad_enabled() -> bool { GRAD_ON.with(|g| g.get()) }`
- 27: `pub fn no_grad<R>(f: impl FnOnce() -> R) -> R {`
- 32: `pub fn with_grad<R>(f: impl FnOnce() -> R) -> R {`
- 41: `type BackFn<T> = Box<dyn Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync>;`
- 45: `pub struct Node<T: Float> {`
- 55: `pub fn unbroadcast<T: Float>(mut g: Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> {`
- 63: `pub fn expand_to<T: Float>(g: &Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> { g.broadcast_to(shape)?.compact() }`
- 67: `pub fn keep<T: Float>(g: &Tensor<T>, d: usize, keepdim: bool) -> Result<Tensor<T>> {  if keepdim { Ok(g.clone()) } else { g.unsqueeze(d as isize) } }`
- 71: `pub fn rows_to_tensor<T: Float>(data: Vec<T>, shape: &[usize], d: usize) -> Result<Tensor<T>> {`
- 81: `pub fn split_ratio<T: Float>(a: &Tensor<T>, b: &Tensor<T>, greater: bool) -> Result<Tensor<T>> {`
- 88: `pub struct Comp<T: Float>(Arc<Node<T>>);`
- 90: `impl<T: Float> fmt::Debug for Comp<T> {`
- 91: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 97: `impl<T: Float> Comp<T> {`
- 100: `pub fn new(data: Tensor<T>, requires_grad: bool) -> Self {`
- 105: `pub fn leaf(data: Tensor<T>) -> Self { Self::new(data, true) }`
- 108: `pub fn constant(data: Tensor<T>) -> Self { Self::new(data, false) }`
- 109: `pub fn non_leaf(data: Tensor<T>) -> Self { Self::new(data, false) }`
- 113: `pub fn from_op(y: Tensor<T>, parents: Vec<Comp<T>>, back: impl Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync + 'static) -> Self {`
- 119: `pub fn un(&self, y: Tensor<T>, bw: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {`
- 124: `fn bin(&self, other: &Comp<T>, y: Tensor<T>, op_a: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static, op_b: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {`
- 138: `pub fn grad(&self) -> Option<Tensor<T>> { self.0.grad.lock().unwrap().clone() }`
- 141: `pub fn zero_grad(&self) { *self.0.grad.lock().unwrap() = None; }`
- 144: `pub fn requires_grad(&self) -> bool { self.0.requires_grad }`
- 147: `pub fn is_leaf(&self) -> bool { self.0.back.is_none() }`
- 150: `pub fn detach(&self) -> Self { Self::constant(self.data()) }`
- 153: `pub fn shape(&self) -> Vec<usize> { self.0.data.read().unwrap().shape().to_vec() }`
- 156: `pub fn ndim(&self) -> usize { self.0.data.read().unwrap().ndim() }`
- 159: `pub fn numel(&self) -> usize { self.0.data.read().unwrap().numel() }`
- 162: `pub fn device(&self) -> Device { self.0.data.read().unwrap().device() }`
- 165: `pub fn data(&self) -> Tensor<T> { self.0.data.read().unwrap().clone() }`
- 168: `pub fn set_data(&self, t: Tensor<T>) -> Result<()> {`
- 175: `pub fn item(&self) -> Result<T> { self.data().item() }`
- 178: `pub fn to_vec(&self) -> Result<Vec<T>> { self.data().to_vec() }`
- 181: `pub fn lin(&self, f: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Result<Self> { Ok(self.un(f(&self.data())?, move |g| f(g))) }`
- 184: `pub fn to_device(&self, dev: Device) -> Result<Self> {`
- 191: `pub fn sgd(&self, lr: T) -> Result<()> {`
- 198: `pub fn topo_sort(&self) -> Vec<Comp<T>> {`
- 216: `pub fn acc_grad(&self, g: Tensor<T>) -> Result<()> {`
- 224: `pub fn backward(&self) -> Result<()> {`
- 230: `pub fn backward_with(&self, b: Tensor<T>) -> Result<()> {`
- 256: `pub fn apply(&self, f: impl Fn(T) -> T + Sync + Send, df: impl Fn(T) -> T + Sync + Send + 'static) -> Result<Self> {`
- 265: `pub fn add(&self, o: &Comp<T>) -> Result<Self> {`
- 273: `pub fn sub(&self, o: &Comp<T>) -> Result<Self> {`
- 281: `pub fn mul(&self, o: &Comp<T>) -> Result<Self> {`
- 290: `pub fn div(&self, o: &Comp<T>) -> Result<Self> {`
- 298: `pub fn maximum(&self, o: &Comp<T>) -> Result<Self> {`
- 306: `pub fn minimum(&self, o: &Comp<T>) -> Result<Self> {`
- 317: `pub fn pow(&self, e: &Comp<T>) -> Result<Self> {`
- 327: `pub fn powf(&self, e: T) -> Result<Self> {`
- 333: `pub fn powi32(&self, n: i32) -> Result<Self> { self.powf(T::from_f64(n as f64)) }`
- 334: `pub fn powi64(&self, n: i64) -> Result<Self> { self.powf(T::from_f64(n as f64)) }`
- 337: `pub fn where_cond(cond: &Tensor<T>, a: &Comp<T>, b: &Comp<T>) -> Result<Self> {`
- 344: `pub fn eq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().eq_t(&o.data())?)) }`
- 345: `pub fn neq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().neq_t(&o.data())?)) }`
- 346: `pub fn gt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().gt(&o.data())?)) }`
- 347: `pub fn lt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().lt(&o.data())?)) }`
- 348: `pub fn ge(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().ge(&o.data())?)) }`
- 349: `pub fn le(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().le(&o.data())?)) }`
- 350: `pub fn thresh_eq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_eq_t(&o.data(), thresh)?)) }`
- 351: `pub fn thresh_neq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_neq_t(&o.data(), thresh)?)) }`
- 356: `pub fn add_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().add_scalar(v)?, |g| Ok(g.clone()))) }`
- 361: `pub fn sub_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().sub_scalar(v)?, |g| Ok(g.clone()))) }`
- 366: `pub fn mul_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().mul_scalar(v)?, move |g| g.mul_scalar(v))) }`
- 371: `pub fn div_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().div_scalar(v)?, move |g| g.div_scalar(v))) }`
- 376: `pub fn neg(&self) -> Result<Self> { let y = self.data().neg()?; Ok(self.un(y, |g| g.neg())) }`
- 381: `pub fn abs(&self) -> Result<Self> {`
- 389: `pub fn square(&self) -> Result<Self> {`
- 397: `pub fn clamp(&self, lo: T, hi: T) -> Result<Self> {`
- 406: `pub fn exp(&self) -> Result<Self> {`
- 415: `pub fn ln(&self) -> Result<Self> {`
- 424: `pub fn sqrt(&self) -> Result<Self> {`
- 433: `pub fn sin(&self) -> Result<Self> {`
- 442: `pub fn cos(&self) -> Result<Self> {`
- 451: `pub fn tanh(&self) -> Result<Self> {`
- 460: `pub fn recip(&self) -> Result<Self> {`
- 467: `pub fn floor(&self) -> Result<Self> { let y = self.data().floor()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }`
- 468: `pub fn ceil(&self) -> Result<Self> { let y = self.data().ceil()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }`
- 477: `pub fn sigmoid(&self) -> Result<Self> {`
- 487: `pub fn relu(&self) -> Result<Self> {`
- 496: `pub fn lrelu(&self, alpha: T) -> Result<Self> {`
- 505: `pub fn rrelu(&self, alpha: T) -> Result<Self> {`
- 515: `pub fn prelu(&self, alpha: &Comp<T>) -> Result<Self> {`
- 531: `pub fn gelu(&self) -> Result<Self> {`
- 548: `pub fn selu(&self, lambda: T, alpha: T) -> Result<Self> {`
- 561: `pub fn heavside(&self) -> Result<Self>{`
- 572: `pub fn elu(&self, alpha: T) -> Result<Self> {`
- 585: `pub fn softplus(&self) -> Result<Self> {`
- 594: `pub fn hardshrink(&self, lambda: T) -> Result<Self> {`
- 602: `pub fn hardtanh(&self, min: T, max: T) -> Result<Self> {`
- 608: `pub fn hardsigmoid(&self) -> Result<Self> {`
- 614: `pub fn tanhshrink(&self) -> Result<Self> {`
- 620: `pub fn silu(&self) -> Result<Self> { self.mul(&self.sigmoid()?) }`
- 621: `pub fn swish(&self) -> Result<Self> { self.silu() }`
- 625: `pub fn softsign(&self) -> Result<Self> {`
- 631: `pub fn mish(&self) -> Result<Self> {`
- 641: `pub fn tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.tril(diagonal)) }`
- 642: `pub fn triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.triu(diagonal)) }`
- 643: `pub fn lower_triangle(&self) -> Result<Self> { self.tril(0) }`
- 644: `pub fn upper_triangle(&self) -> Result<Self> { self.triu(0) }`
- 645: `pub fn alt_tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_tril(diagonal)) }`
- 646: `pub fn alt_triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_triu(diagonal)) }`
- 647: `pub fn alt_lower_triangle(&self) -> Result<Self> { self.alt_tril(0) }`
- 648: `pub fn alt_upper_triangle(&self) -> Result<Self> { self.alt_triu(0) }`
- 650: `pub fn reshape(&self, shape: &[isize]) -> Result<Self> {`
- 657: `pub fn flatten(&self) -> Result<Self> {`
- 661: `pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> {`
- 665: `pub fn t(&self) -> Result<Self> {`
- 669: `pub fn permute(&self, dims: &[usize]) -> Result<Self> {`
- 677: `pub fn unsqueeze(&self, dim: isize) -> Result<Self> {`
- 684: `pub fn squeeze(&self, dim: isize) -> Result<Self> {`
- 691: `pub fn squeeze_all(&self) -> Result<Self> {`
- 695: `pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> {`
- 699: `pub fn expand(&self, shape: &[usize]) -> Result<Self> {  self.broadcast_to(shape) }`
- 702: `pub fn flip(&self, dim: isize) -> Result<Self> {`
- 706: `pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> {`
- 721: `pub fn select(&self, dim: isize, index: usize) -> Result<Self> {`
- 725: `pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {`
- 731: `pub fn cat(vars: &[&Comp<T>], dim: isize) -> Result<Self> {`
- 744: `pub fn cat_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{`
- 751: `pub fn stack(vars: &[&Comp<T>], dim: isize) -> Result<Self> {`
- 759: `pub fn stack_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{`
- 767: `pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {`
- 786: `pub fn sum(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 792: `pub fn mean(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 796: `pub fn extreme(&self, dim: isize, keepdim: bool, is_max: bool) -> Result<Self> {`
- 805: `pub fn max(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, true) }`
- 808: `pub fn min(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, false) }`
- 811: `pub fn prod(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 832: `pub fn sum_all(&self) -> Result<Self> { self.flatten()?.sum(0, false) }`
- 833: `pub fn mean_all(&self) -> Result<Self> { self.flatten()?.mean(0, false) }`
- 834: `pub fn max_all(&self) -> Result<Self> { self.flatten()?.max(0, false) }`
- 835: `pub fn min_all(&self) -> Result<Self> { self.flatten()?.min(0, false) }`
- 836: `pub fn prod_all(&self) -> Result<Self> { self.flatten()?.prod(0, false) }`
- 837: `pub fn range(&self, dim: isize) -> Result<Self> { self.max(dim, true)?.sub(&self.min(dim, true)?) }`
- 838: `pub fn range_all(&self) -> Result<Self> { self.max_all()?.sub(&self.min_all()?) }`
- 841: `pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {`
- 865: `pub fn p99(&self) -> Result<Self> { self.percentile(99.0, 0, true) }`
- 866: `pub fn p95(&self) -> Result<Self> { self.percentile(99.0, 0, true) }`
- 867: `pub fn p90(&self) -> Result<Self> { self.percentile(99.0, 0, true) }`
- 869: `pub fn p99_all(&self) -> Result<Self> { self.flatten()?.percentile(99.0, 0, false) }`
- 870: `pub fn p95_all(&self) -> Result<Self> { self.flatten()?.percentile(95.0, 0, false) }`
- 871: `pub fn p90_all(&self) -> Result<Self> { self.flatten()?.percentile(90.0, 0, false) }`
- 874: `pub fn median(&self, dim: isize, keepdim: bool) -> Result<Self> { self.percentile(50.0, dim, keepdim) }`
- 876: `pub fn percentile_all(&self, p: f64) -> Result<Self> { self.flatten()?.percentile(p, 0, false) }`
- 878: `pub fn median_all(&self) -> Result<Self> { self.percentile_all(50.0) }`
- 880: `pub fn quartile(&self, dim: isize, qtile: Quartile) -> Result<Self> {`
- 885: `pub fn quartile_all(&self, qtile: Quartile) -> Result<Self> { self.flatten()?.quartile(0, qtile)?.reshape(&[]) }`
- 887: `pub fn iqr(&self, dim: isize) -> Result<Self> { self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?) }`
- 889: `pub fn iqr_all(&self) -> Result<Self> { self.quartile_all(Quartile::Q3)?.sub(&self.quartile_all(Quartile::Q1)?) }`
- 891: `pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> {`
- 897: `pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }`
- 899: `pub fn var_all(&self, is_sample: bool) -> Result<Self> { self.flatten()?.var(0, false, is_sample) }`
- 901: `pub fn std_all(&self, is_sample: bool) -> Result<Self> { self.var_all(is_sample)?.sqrt() }`
- 903: `pub fn coeff_of_var(&self, dim: isize, is_sample: bool) -> Result<Self> { self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }`
- 905: `pub fn coeff_of_var_all(&self, is_sample: bool) -> Result<Self> { self.std_all(is_sample)?.div(&self.mean_all()?)?.mul_scalar(T::from_f64(100.0)) }`
- 907: `pub fn mag(&self) -> Result<Self> { self.square()?.sum_all()?.sqrt() }`
- 909: `pub fn cov(&self, other: &Self) -> Result<Self> {`
- 916: `pub fn pearson(&self, other: &Self) -> Result<Self> { self.cov(other)?.div(&self.std_all(true)?.mul(&other.std_all(true)?)?) }`
- 918: `pub fn corr(&self, other: &Self) -> Result<Self> { self.pearson(other) }`
- 920: `pub fn cov_matrix(&self) -> Result<Self> {`
- 927: `pub fn corrcoef(&self) -> Result<Self> {`
- 933: `pub fn corr_mat(&self) -> Result<Self> { self.corrcoef() }`
- 935: `pub fn skewness(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(3)?.mean_all() }`
- 937: `pub fn kurtosis(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(4)?.mean_all() }`
- 939: `pub fn skewness_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }`
- 941: `pub fn kurtosis_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }`
- 943: `pub fn matmul_nd(&self, o: &Comp<T>) -> Result<Self> {`
- 949: `pub fn matmul(&self, o: &Comp<T>) -> Result<Self> {`
- 957: `pub fn dot(&self, o: &Comp<T>) -> Result<Self> {`
- 962: `pub fn cross(&self, o: &Comp<T>) -> Result<Self> {`
- 972: `pub fn outer(&self, o: &Comp<T>) -> Result<Self> {`
- 977: `pub fn diag(&self) -> Result<Self> {`
- 986: `pub fn trace(&self) -> Result<Self> {`
- 991: `pub fn inv(&self) -> Result<Self> {`
- 997: `pub fn det(&self) -> Result<Self> {`
- 1004: `pub fn solve(&self, b: &Comp<T>) -> Result<Self> {`
- 1017: `pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {`
- 1026: `pub fn normalize(&self, dim: isize) -> Result<Self> { let n = self.norm(2.0, dim, true)?.add_scalar(T::from_f64(1e-12))?; self.div(&n) }`
- 1028: `pub fn cosine_similarity(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.normalize(dim)?.mul(&o.normalize(dim)?)?.sum(dim, false) }`
- 1030: `pub fn pdim_dist(&self, o: &Comp<T>, p: f64, dim: isize, keepdim: bool) -> Result<Self> { self.sub(o)?.norm(p, dim, keepdim) }`
- 1032: `pub fn manhatten(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(1.0, dim, true) }`
- 1034: `pub fn euclidean(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(2.0, dim, true) }`
- 1036: `pub fn softmax(&self, dim: isize) -> Result<Self> {`
- 1042: `pub fn logsumexp(&self, dim: isize, keepdim: bool) -> Result<Self> {`
- 1049: `pub fn log_softmax(&self, dim: isize) -> Result<Self> { self.sub(&self.logsumexp(dim, true)?) }`
- 1051: `pub fn layer_norm(&self, eps: T) -> Result<Self> {`
- 1065: `impl<T: Float> std::ops::Neg for &Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(self).expect("Comp neg failed") } }`
- 1066: `impl<T: Float> std::ops::Neg for Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(&self).expect("Comp neg failed") } }`
- 1070: `impl<T: Float> std::ops::$tr<&Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1071: `impl<T: Float> std::ops::$tr<Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(&self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1072: `impl<T: Float> std::ops::$tr<&Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(&self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1073: `impl<T: Float> std::ops::$tr<Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }`
- 1076: `impl_bin_ops_comp!(Add, add);`
- 1077: `impl_bin_ops_comp!(Sub, sub);`
- 1078: `impl_bin_ops_comp!(Mul, mul);`
- 1079: `impl_bin_ops_comp!(Div, div);`
- 1083: `impl std::ops::Add<$t> for &Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }`
- 1084: `impl std::ops::Sub<$t> for &Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }`
- 1085: `impl std::ops::Mul<$t> for &Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }`
- 1086: `impl std::ops::Div<$t> for &Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }`
- 1087: `impl std::ops::Add<$t> for Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }`
- 1088: `impl std::ops::Sub<$t> for Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }`
- 1089: `impl std::ops::Mul<$t> for Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }`
- 1090: `impl std::ops::Div<$t> for Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }`
- 1094: `impl_scalar_ops_comp!(f32);`
- 1095: `impl_scalar_ops_comp!(f64);`

### `src/display.rs`
- 5: `const EDGE: usize = 3;`
- 9: `fn _fmt_helper<T: Element>(f: &mut fmt::Formatter<'_>, data: &[T], shape: &[usize], depth: usize) -> fmt::Result {`
- 28: `impl<T: Element> Display for Tensor<T> {`
- 29: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 46: `impl <T:Element> Tensor<T>{`
- 49: `pub fn rprint(t: &Tensor<T>) -> Result<(),Box<dyn Error>>{`
- 56: `fn _raw_fmt_helper<T: Element>(data: &[T], shape: &[usize], depth: usize) -> Result<(), Box<dyn Error>> {`
- 69: `impl<T: Element> fmt::Debug for Tensor<T> {`
- 70: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`

### `src/dtype.rs`
- 6: `pub trait DeviceElem: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin {}`
- 8: `impl<T: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin> DeviceElem for T {}`
- 11: `pub trait DeviceElem {}`
- 13: `impl<T> DeviceElem for T {}`
- 15: `pub trait _Element: Copy + Send + Sync + 'static + PartialOrd + Debug + Display + Add<Output = Self> + Sub<Output = Self> + Mul<Output = Self> + Div<Output = Self> + DeviceElem + AddAssign<Self> + SubAssign<Self> + MulAssign<Self> + DivAssi`
- 16: `const NAME: &'static str;`
- 17: `const CUDA_TYPE: Option<&'static str>;`
- 18: `fn zero() -> Self;`
- 19: `fn one() -> Self;`
- 20: `fn lowest() -> Self;`
- 21: `fn highest() -> Self;`
- 22: `fn from_f64(v: f64) -> Self;`
- 23: `fn to_f64(self) -> f64;`
- 24: `fn from_f32(v: f32) -> Self;`
- 25: `fn to_f32(self) -> f32;`
- 26: `fn max(self,other: Self) -> Self{`
- 33: `fn min(self,other: Self) -> Self{`
- 40: `fn clamp(self,lb: Self,ub:Self) -> Self{`
- 44: `fn map(self,f: impl Fn(Self) -> Self ) -> Self{`
- 50: `pub trait Element: _Element + Neg<Output = Self>{`
- 51: `fn abs(self) -> Self {`
- 55: `fn sign(self) -> Self{`
- 61: `pub trait Float: Element {`
- 62: `fn epsilon() -> Self;`
- 63: `fn exp(self) -> Self;`
- 64: `fn ln(self) -> Self;`
- 65: `fn log(self,base:Self) -> Self;`
- 66: `fn sqrt(self) -> Self;`
- 67: `fn sin(self) -> Self;`
- 68: `fn cos(self) -> Self;`
- 69: `fn tanh(self) -> Self;`
- 70: `fn powf(self, e: Self) -> Self;`
- 71: `fn square(self) -> Self;`
- 72: `fn cube(self) -> Self;`
- 73: `fn floor(self) -> Self;`
- 74: `fn ceil(self) -> Self;`
- 75: `fn is_nan(self) -> bool;`
- 80: `impl _Element for $t{`
- 81: `const NAME: &'static str = $name;`
- 82: `const CUDA_TYPE: Option<&'static str> = Some($cuda);`
- 83: `fn zero() -> Self { 0.0 }`
- 84: `fn one() -> Self { 1.0 }`
- 85: `fn lowest() -> Self { <$t>::NEG_INFINITY }`
- 86: `fn highest() -> Self { <$t>::INFINITY }`
- 87: `fn from_f64(v: f64) -> Self { v as $t }`
- 88: `fn to_f64(self) -> f64 { self as f64 }`
- 89: `fn from_f32(v: f32) -> Self{v as $t}`
- 90: `fn to_f32(self) -> f32{self as f32}`
- 93: `impl Element for $t {}`
- 95: `impl Float for $t {`
- 96: `fn exp(self) -> Self { <$t>::exp(self) }`
- 97: `fn ln(self) -> Self { <$t>::ln(self) }`
- 98: `fn sqrt(self) -> Self { <$t>::sqrt(self) }`
- 99: `fn sin(self) -> Self { <$t>::sin(self) }`
- 100: `fn cos(self) -> Self { <$t>::cos(self) }`
- 101: `fn tanh(self) -> Self { <$t>::tanh(self) }`
- 102: `fn powf(self, e: Self) -> Self { <$t>::powf(self, e) }`
- 103: `fn log(self, base:Self) -> Self { <$t>::log(self,base) }`
- 104: `fn square(self) -> Self { <$t>::powf(self, 2.0) }`
- 105: `fn cube(self) -> Self { <$t>::powf(self, 3.0) }`
- 106: `fn floor(self) -> Self { <$t>::floor(self) }`
- 107: `fn ceil(self) -> Self { <$t>::ceil(self) }`
- 108: `fn is_nan(self) -> bool { <$t>::is_nan(self) }`
- 109: `fn epsilon() -> Self { <$t>::EPSILON }`
- 116: `impl _Element for $t{`
- 117: `const NAME: &'static str = $name;`
- 118: `const CUDA_TYPE: Option<&'static str> = None;`
- 119: `fn zero() -> Self { 0 }`
- 120: `fn one() -> Self { 1 }`
- 121: `fn lowest() -> Self { <$t>::MIN }`
- 122: `fn highest() -> Self { <$t>::MAX }`
- 123: `fn from_f64(v: f64) -> Self { v as $t }`
- 124: `fn to_f64(self) -> f64 { self as f64 }`
- 125: `fn from_f32(v: f32) -> Self{v as $t}`
- 126: `fn to_f32(self) -> f32{self as f32}`
- 129: `impl Element for $t {}`
- 136: `impl _Element for $t {`
- 137: `const NAME: &'static str = $name;`
- 138: `const CUDA_TYPE: Option<&'static str> = None;`
- 139: `fn zero() -> Self { 0 }`
- 140: `fn one() -> Self { 1 }`
- 141: `fn lowest() -> Self { <$t>::MIN }`
- 142: `fn highest() -> Self { <$t>::MAX }`
- 143: `fn from_f64(v: f64) -> Self { v as $t }`
- 144: `fn to_f64(self) -> f64 { self as f64 }`
- 145: `fn from_f32(v: f32) -> Self{v as $t}`
- 146: `fn to_f32(self) -> f32{self as f32}`
- 153: `impl_float!(f32, "f32", "float");`
- 154: `impl_float!(f64, "f64", "double");`
- 156: `impl_uint!(u8,"u8");`
- 157: `impl_uint!(u16,"u16");`
- 158: `impl_uint!(u32,"u32");`
- 159: `impl_uint!(u64,"u64");`
- 160: `impl_uint!(usize,"usize");`
- 162: `impl_int!(i8, "i8");`
- 163: `impl_int!(i16, "i16");`
- 164: `impl_int!(i32, "i32");`
- 165: `impl_int!(i64, "i64");`
- 166: `impl_int!(isize, "isize");`
- 168: `pub enum Dtype<T>{`

### `src/error.rs`
- 5: `pub enum TensorError {`
- 15: `pub type TensorResult<T> = std::result::Result<T, TensorError>;`
- 16: `pub type Result<T> = std::result::Result<T, TensorError>;`
- 18: `impl Error for TensorError {}`
- 20: `impl fmt::Display for TensorError {`
- 21: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`

### `src/layout.rs`
- 4: `pub struct Layout {`
- 12: `pub fn contiguous_strides(shape: &[usize]) -> Vec<isize> {`
- 23: `pub fn normalize_dim(dim: isize, ndim: usize) -> TensorResult<usize> {`
- 33: `pub fn normalize_dim_inclusive(dim: isize, ndim: usize) -> TensorResult<usize> {`
- 43: `pub fn broadcast_shapes(a: &[usize], b: &[usize]) -> TensorResult<Vec<usize>> {`
- 56: `impl Layout {`
- 59: `pub fn contiguous(shape: &[usize]) -> Self {`
- 64: `pub fn new(shape: Vec<usize>, strides: Vec<isize>, offset: usize) -> TensorResult<Self> {`
- 71: `pub fn shape(&self) -> &[usize] { &self.shape }`
- 73: `pub fn strides(&self) -> &[isize] { &self.strides }`
- 75: `pub fn offset(&self) -> usize { self.offset }`
- 77: `pub fn ndim(&self) -> usize { self.shape.len() }`
- 79: `pub fn numel(&self) -> usize { self.shape.iter().product() }`
- 82: `pub fn is_contiguous(&self) -> bool {`
- 94: `pub fn reshape(&self, new_shape: &[usize]) -> TensorResult<Layout> {`
- 108: `pub fn permute(&self, dims: &[usize]) -> TensorResult<Layout> {`
- 118: `pub fn transpose(&self, d0: usize, d1: usize) -> TensorResult<Layout> {`
- 128: `pub fn broadcast_to(&self, target: &[usize]) -> TensorResult<Layout> {`
- 151: `pub fn narrow(&self, dim: usize, st: usize, l: usize) -> TensorResult<Layout> {`
- 163: `pub fn select(&self, dim: usize, index: usize) -> TensorResult<Layout> {`
- 171: `pub fn unsqueeze(&self, dim: usize) -> Layout {`
- 180: `pub fn squeeze(&self, dim: usize) -> TensorResult<Layout> {`
- 189: `pub fn flip(&self, dim: usize) -> TensorResult<Layout> {`
- 201: `pub fn offsets(&self) -> StridedIter {`
- 206: `pub struct StridedIter {`
- 214: `impl Iterator for StridedIter {`
- 215: `type Item = usize;`
- 217: `fn next(&mut self) -> Option<usize> {`
- 235: `fn all<F>(&mut self,mut f: F) -> bool`
- 248: `fn any<F>(&mut self,mut f: F) -> bool`
- 261: `fn size_hint(&self) -> (usize, Option<usize>) {`

### `src/lib.rs`
- 1: `pub mod display;`
- 2: `pub mod dtype;`
- 3: `pub mod error;`
- 4: `pub mod tensor;`
- 5: `pub mod storage;`
- 6: `pub mod layout;`
- 7: `pub mod par;`
- 8: `pub mod ops_elementwise;`
- 9: `pub mod ops_linalg;`
- 10: `pub mod ops_stats;`
- 12: `pub mod cuda;`
- 13: `pub mod autograd;`

### `src/ops_elementwise.rs`
- 11: `pub enum UnaryOp { Neg, Abs, Exp, Ln, Sqrt, Sin, Cos, Tanh, Sigmoid, Relu, Recip, Square, Gelu, Floor, Ceil }`
- 14: `pub enum BinaryOp { Add, Sub, Mul, Div, Max, Min, Eq, Neq, Gt, Lt, Ge, Le, Pow }`
- 16: `impl<T: Element> Tensor<T> {`
- 19: `pub fn unary_with(&self, _op: UnaryOp, f: impl Fn(T) -> T + Sync + Send) -> TensorResult<Self> {`
- 28: `pub fn zip_with(&self, rhs: &Self, _op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {`
- 51: `pub fn scalar_op(&self, v: T, op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {`
- 61: `pub fn count(&self) -> usize{ self.numel()}`
- 64: `pub fn neg(&self) -> TensorResult<Self> {`
- 69: `pub fn abs(&self) -> TensorResult<Self> { self.unary_with(`
- 74: `pub fn square(&self) -> TensorResult<Self> {`
- 79: `pub fn clamp(&self, lo: T, hi: T) -> TensorResult<Self> {`
- 88: `pub fn add(&self, rhs: &Self) -> TensorResult<Self> {`
- 93: `pub fn sub(&self, rhs: &Self) -> TensorResult<Self> {`
- 98: `pub fn mul(&self, rhs: &Self) -> TensorResult<Self> {`
- 103: `pub fn div(&self, rhs: &Self) -> TensorResult<Self> {`
- 108: `pub fn maximum(&self, rhs: &Self) -> TensorResult<Self> {`
- 113: `pub fn minimum(&self, rhs: &Self) -> TensorResult<Self> {`
- 118: `pub fn relu(&self) -> TensorResult<Self> {`
- 123: `pub fn thresh_eq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{`
- 128: `pub fn thresh_neq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{`
- 133: `pub fn eq_t(&self, rhs: &Self) -> TensorResult<Self> {`
- 138: `pub fn neq_t(&self, rhs: &Self) -> TensorResult<Self> {`
- 143: `pub fn gt(&self, rhs: &Self) -> TensorResult<Self> {`
- 148: `pub fn lt(&self, rhs: &Self) -> TensorResult<Self> {`
- 153: `pub fn ge(&self, rhs: &Self) -> TensorResult<Self> {`
- 158: `pub fn le(&self, rhs: &Self) -> TensorResult<Self> {`
- 163: `pub fn add_scalar(&self, v: T) -> TensorResult<Self> {`
- 168: `pub fn sub_scalar(&self, v: T) -> TensorResult<Self> {`
- 173: `pub fn mul_scalar(&self, v: T) -> TensorResult<Self> {`
- 178: `pub fn div_scalar(&self, v: T) -> TensorResult<Self> {`
- 183: `pub fn where_cond(&self, a: &Self, b: &Self) -> TensorResult<Self> {`
- 202: `fn _tri(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {`
- 214: `pub fn tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, true) }`
- 217: `pub fn lower_triangle(&self) -> TensorResult<Self> { self._tri(0, true) }`
- 220: `pub fn triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, false) }`
- 223: `pub fn upper_triangle(&self) -> TensorResult<Self> { self._tri(0, false) }`
- 225: `fn _tri_alt(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {`
- 238: `fn logic_reduce(&self,f: impl FnMut(T) -> bool,all:bool) -> TensorResult<bool>{`
- 248: `pub fn all(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, true)}`
- 251: `pub fn any(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, false)}`
- 255: `pub fn alt_tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, true) }`
- 258: `pub fn alt_lower_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, true) }`
- 261: `pub fn alt_triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, false) }`
- 264: `pub fn alt_upper_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, false) }`
- 268: `impl<T: Float> Tensor<T> {`
- 271: `pub fn exp(&self) -> TensorResult<Self> {`
- 276: `pub fn ln(&self) -> TensorResult<Self> {`
- 281: `pub fn sqrt(&self) -> TensorResult<Self> {`
- 286: `pub fn sin(&self) -> TensorResult<Self> {`
- 291: `pub fn cos(&self) -> TensorResult<Self> {`
- 296: `pub fn tanh(&self) -> TensorResult<Self> {`
- 301: `pub fn floor(&self) -> TensorResult<Self> {`
- 306: `pub fn ceil(&self) -> TensorResult<Self> {`
- 311: `pub fn recip(&self) -> TensorResult<Self> {`
- 316: `pub fn sigmoid(&self) -> TensorResult<Self> {`
- 321: `pub fn gelu(&self) -> TensorResult<Self> {`
- 330: `pub fn tanhshrink(&self) -> TensorResult<Self> { self.sub(&self.tanh()?)}`
- 335: `pub fn hardsigmoid(&self) -> TensorResult<Self> { self.add(&self.ones_like().mul_scalar(T::from_f64(3.0))?)?.div_scalar(T::from_f64(6.0))?.clamp(T::zero(), T::one())}`
- 339: `pub fn hardtanh(&self,min:T,max:T) -> TensorResult<Self>{self.clamp(min,max)}`
- 344: `pub fn hardshrink(&self,lambda:T) -> TensorResult<Self> {`
- 350: `pub fn silu(&self) -> TensorResult<Self> {self.mul(&self.sigmoid()?)}`
- 351: `pub fn swish(&self) -> TensorResult<Self> {self.silu()}`
- 355: `pub fn selu(&self,lambda:T,alpha:T) -> TensorResult<Self>{`
- 361: `pub fn softplus(&self) -> TensorResult<Self>{Ok(self.ones_like().add(&self.exp()?).ln()?)}`
- 365: `pub fn softsign(&self) -> TensorResult<Self>{ self.div(&self.ones_like().add(&self.abs()?)) }`
- 369: `pub fn mish(&self) -> TensorResult<Self> { self.mul(&self.softplus()?.tanh()?)}`
- 373: `pub fn elu(&self,alpha:T) -> TensorResult<Self>{ self.map(|x| if x > T::zero() { x } else { alpha * (x.exp() - T::one()) })}`
- 377: `pub fn heavside(&self) -> TensorResult<Self>{ self.map(|x| if x >= T::zero() { T::one() } else { T::zero() })}`
- 380: `pub fn lrelu(&self, alpha: T) -> TensorResult<Self> { self.unary_with(UnaryOp::Relu, |x| if x > T::zero() { x } else { alpha * x })}`
- 383: `pub fn pow(&self, rhs: &Self) -> TensorResult<Self> { self.zip_with(rhs, BinaryOp::Pow, |a, b| a.powf(b)) }`
- 386: `pub fn powf(&self, e: T) -> TensorResult<Self> { self.scalar_op(e, BinaryOp::Pow, |a, b| a.powf(b)) }`
- 389: `pub fn powi32(&self, n: i32) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }`
- 390: `pub fn powi64(&self, n: i64) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }`
- 393: `pub fn sign(&self) -> TensorResult<Self> { self.map(T::sign) }`
- 402: `impl<T: Element> $tr<&Tensor<T>> for &Tensor<T> {`
- 403: `type Output = Tensor<T>;`
- 406: `impl<T: Element> $tr<Tensor<T>> for Tensor<T> {`
- 407: `type Output = Tensor<T>;`
- 410: `impl<T: Element> $tr<&Tensor<T>> for Tensor<T> {`
- 411: `type Output = Tensor<T>;`
- 414: `impl<T: Element> $tr<Tensor<T>> for &Tensor<T> {`
- 415: `type Output = Tensor<T>;`
- 420: `impl_bin_ops!(Add, add);`
- 421: `impl_bin_ops!(Sub, sub);`
- 422: `impl_bin_ops!(Mul, mul);`
- 423: `impl_bin_ops!(Div, div);`
- 427: `impl Add<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }`
- 428: `impl Sub<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }`
- 429: `impl Mul<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }`
- 430: `impl Div<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }`
- 431: `impl Add<$t> for Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }`
- 432: `impl Sub<$t> for Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }`
- 433: `impl Mul<$t> for Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }`
- 434: `impl Div<$t> for Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }`
- 437: `impl_scalar_ops!(f32);`
- 438: `impl_scalar_ops!(f64);`
- 439: `impl_scalar_ops!(i32);`
- 440: `impl_scalar_ops!(i64);`
- 442: `impl<T: Element> Neg for &Tensor<T> {`
- 443: `type Output = Tensor<T>;`
- 444: `fn neg(self) -> Tensor<T> { Tensor::neg(self).expect("Tensor neg failed") }`
- 447: `impl<T: Element> Neg for Tensor<T> {`
- 448: `type Output = Tensor<T>;`
- 449: `fn neg(self) -> Tensor<T> { Tensor::neg(&self).expect("Tensor neg failed") }`

### `src/ops_linalg.rs`
- 13: `impl<T: Element> Tensor<T> {`
- 17: `pub fn conv2d(&self, weight: &Self, bias: Option<&Self>, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {`
- 59: `pub fn conv2d_backward(&self, weight: &Self, output_gradient: &Self, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Self, Self)> {`
- 129: `pub fn max_pool2d_with_indices(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Tensor<i64>)> {`
- 150: `pub fn max_pool2d_backward(&self, indices: &Tensor<i64>, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {`
- 168: `pub fn avg_pool2d(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {`
- 187: `pub fn avg_pool2d_backward(&self, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {`
- 215: `pub fn matmul(&self, rhs: &Self) -> TensorResult<Self> {`
- 239: `pub fn dot(&self, rhs: &Self) -> TensorResult<Self> {`
- 247: `pub fn cross(&self, rhs: &Self) -> TensorResult<Self> {`
- 257: `pub fn outer(&self, rhs: &Self) -> TensorResult<Self> {`
- 264: `pub fn diag(&self) -> TensorResult<Self> {`
- 280: `pub fn trace(&self) -> TensorResult<T> {`
- 286: `fn pool2d_shape(shape: &[usize], kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(usize, usize, usize, usize, usize, usize)> {`
- 299: `fn cpu_matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> TensorResult<Tensor<T>> {`
- 337: `pub fn gauss_jordan<T: Float>(lhs: &mut [T], l_lhs: usize, rhs: &mut [T], l_rhs: usize) -> Option<T> {`
- 368: `impl<T: Float> Tensor<T> {`
- 371: `pub fn is_linear_check(&self) -> TensorResult<usize> {`
- 377: `pub fn is_square_check(&self) -> TensorResult<usize> {`
- 383: `pub fn is_cubic_check(&self) -> TensorResult<usize>{`
- 389: `pub fn is_nthbic_check(&self) -> TensorResult<usize>{`
- 396: `pub fn is_linear(&self) -> bool {`
- 401: `pub fn is_square(&self) -> bool{`
- 406: `pub fn is_cubic(&self) -> bool{`
- 411: `pub fn is_nthbic(&self) -> bool{`
- 416: `pub fn solve(&self, b: &Self) -> TensorResult<Self> {`
- 431: `pub fn inv(&self) -> TensorResult<Self> {`
- 437: `pub fn det(&self) -> TensorResult<T> {`
- 449: `pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> {`
- 459: `pub fn normalize(&self, dim: isize) -> TensorResult<Self> {`
- 465: `pub fn cosine_similarity(&self, rhs: &Self, dim: isize) -> TensorResult<Self> {`
- 470: `pub fn softmax(&self, dim: isize) -> TensorResult<Self> {`
- 483: `pub fn logsumexp(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {`
- 491: `pub fn log_softmax(&self, dim: isize) -> TensorResult<Self> {`
- 496: `pub fn layer_norm(&self, eps: T) -> TensorResult<Self> {`
- 508: `pub fn pdim_dist(&self,other: Tensor<T>,p:f64,dim:isize,keepdim: bool) -> TensorResult<Self>{`
- 514: `pub fn manhatten(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{`
- 520: `pub fn euclidean(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{`

### `src/ops_stats.rs`
- 11: `pub enum ReduceOp { Sum, Max, Min }`
- 14: `fn sorted<T: Element + PartialOrd>(s: &[T]) -> Vec<T> {`
- 21: `fn percentile_of<T: Element + PartialOrd>(s: &[T], p: f64) -> T {`
- 31: `fn mode_of<T: Element + PartialOrd>(s: &[T]) -> T {`
- 42: `impl<T: Element + PartialOrd> Tensor<T> {`
- 45: `pub fn median(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 50.0))) }`
- 47: `pub fn median_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 50.0)) }`
- 49: `pub fn quartile(&self,dim:isize,qtile: Quartile) -> TensorResult<Tensor<T>>{`
- 59: `pub fn quartile_all(&self,qtile: Quartile) -> TensorResult<T>{`
- 71: `pub fn p99(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 99.0))) }`
- 73: `pub fn p95(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 95.0))) }`
- 75: `pub fn p90(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 90.0))) }`
- 79: `pub fn p99_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 99.0)) }`
- 81: `pub fn p95_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 95.0)) }`
- 83: `pub fn p90_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 90.0)) }`
- 86: `pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, p))) }`
- 88: `pub fn percentile_all(&self, p: f64) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, p)) }`
- 90: `pub fn mode(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {self.via_host(|t| t.reduce_with(dim, keepdim, mode_of))}`
- 92: `pub fn mode_all(&self) -> TensorResult<T> { Ok(mode_of(&self.host_data()?)) }`
- 96: `impl<T: Element> Tensor<T> {`
- 99: `pub fn reduce_with<R: Element>(&self, dim: isize, keepdim: bool, f: impl Fn(&[T]) -> R + Sync + Send) -> TensorResult<Tensor<R>> {`
- 118: `fn reduce_op(&self, dim: isize, keepdim: bool, op: ReduceOp) -> TensorResult<Self> {`
- 138: `pub fn sum(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Sum) }`
- 142: `pub fn max(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Max) }`
- 146: `pub fn min(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Min) }`
- 150: `pub fn prod(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| s.iter().fold(T::one(), |a, &b| a * b))) }`
- 153: `pub fn sum_all(&self) -> TensorResult<T> { self.flatten()?.sum(0, false)?.item() }`
- 156: `pub fn max_all(&self) -> TensorResult<T> { self.flatten()?.max(0, false)?.item() }`
- 159: `pub fn min_all(&self) -> TensorResult<T> { self.flatten()?.min(0, false)?.item() }`
- 162: `pub fn prod_all(&self) -> TensorResult<T> { self.flatten()?.prod(0, false)?.item() }`
- 165: `pub fn argmax(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i64>> {`
- 170: `pub fn argmin(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i64>> {`
- 175: `pub fn mean(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {`
- 181: `pub fn mean_all(&self) -> TensorResult<T> { Ok(T::from_f64(self.sum_all()?.to_f64() / self.numel() as f64)) }`
- 184: `pub fn range(&self,dim:isize) -> TensorResult<Tensor<T>>{`
- 196: `pub fn range_all(&self) -> TensorResult<T>{`
- 203: `pub fn iqr(&self,dim: isize) -> TensorResult<Tensor<T>>{ self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?)}`
- 206: `pub fn iqr_all(&self) -> TensorResult<T>{Ok(self.quartile_all(Quartile::Q3)? - self.quartile_all(Quartile::Q1)?)}`
- 211: `impl<T: Float> Tensor<T> {`
- 216: `pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> {`
- 226: `pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }`
- 231: `pub fn var_all(&self, is_sample: bool) -> TensorResult<T> { self.flatten()?.var(0, false, is_sample)?.item() }`
- 236: `pub fn std_all(&self, is_sample: bool) -> TensorResult<T> { Ok(self.var_all(is_sample)?.sqrt()) }`
- 241: `pub fn coeff_of_var(&self,dim:isize,is_sample:bool) -> TensorResult<Tensor<T>>{ self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }`
- 246: `pub fn coeff_of_var_all(&self,is_sample:bool) -> TensorResult<T>{ Ok(self.std_all(is_sample)?.div(self.mean_all()?).mul(T::from_f64(100.0))) }`
- 249: `pub fn mag(&self) -> TensorResult<T> { Ok(self.square()?.sum_all()?.sqrt()) }`
- 253: `pub fn cov(&self, other: &Self) -> TensorResult<T> {`
- 263: `pub fn pearson(&self, other: &Self) -> TensorResult<T> { Ok(T::from_f64(self.cov(other)?.to_f64() / (self.std_all(true)?.to_f64() * other.std_all(true)?.to_f64()))) }`
- 264: `pub fn corr(&self, other: &Self) -> TensorResult<T> { self.pearson(other) }`
- 269: `pub fn cov_matrix(&self) -> TensorResult<Self> {`
- 277: `pub fn corrcoef(&self) -> TensorResult<Self> {`
- 282: `pub fn corr_mat(&self) -> TensorResult<Self> { self.corrcoef()}`
- 285: `pub fn skewness(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(3)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }`
- 288: `pub fn skewness_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }`
- 291: `pub fn kurtosis_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }`
- 294: `pub fn kurtosis(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(4)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }`

### `src/par.rs`
- 5: `const MX_PARALLEL: usize = 1 << 15;`
- 7: `pub fn map_slice<A: Sync, R: Send>(src: &[A], f: impl Fn(&A) -> R + Sync + Send) -> Vec<R> {`
- 16: `pub fn map_range<R: Send>(len: usize, f: impl Fn(usize) -> R + Sync + Send) -> Vec<R> {`
- 24: `pub fn zip_slices<A: Sync, B: Sync, R: Send>(a: &[A], b: &[B], f: impl Fn(&A, &B) -> R + Sync + Send) -> Vec<R> {`
- 33: `pub fn for_each_row<R: Send>(out: &mut [R], row_len: usize, work_per_row: usize, f: impl Fn(usize, &mut [R]) + Sync + Send) {`
- 45: `pub fn reduce<T: Sync + Send + Copy, R: Send + Copy>(data: &[T], init: R, f: impl Fn(R, T) -> R + Sync + Send) -> R {`
- 49: `pub fn sort<T: Send + Ord>(data: &mut [T]) {`
- 58: `pub fn reverse<T: Send>(data: &mut [T]) {`
- 67: `pub fn sort_by<T: Send>(data: &mut [T], compare: impl Fn(&T, &T) -> std::cmp::Ordering + Sync + Send) {`
- 77: `pub fn argmin<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {`
- 88: `pub fn argmax<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {`

### `src/storage.rs`
- 5: `pub enum Storage<T: Element> {`
- 11: `impl<T: Element> Storage<T> {`
- 12: `pub fn len(&self) -> usize {`
- 20: `pub fn is_empty(&self) -> bool { self.len() == 0 }`
- 22: `pub fn device(&self) -> Device {`
- 30: `pub fn as_cpu(&self) -> Option<&[T]> {`
- 38: `pub fn as_ptr(&self) -> *const T {`

### `src/tensor.rs`
- 14: `pub struct Tensor<T: Element> {`
- 19: `impl<T: Element> Tensor<T> {`
- 22: `pub fn from_comp(storage: Storage<T>, layout: Layout) -> Self {`
- 27: `pub fn from_1d(data: Vec<T>) -> Result<Self>{`
- 34: `pub fn from_2d(data: Vec<Vec<T>>) -> Result<Self>{`
- 46: `pub fn from_3d(data: Vec<Vec<Vec<T>>>) -> Result<Self>{`
- 63: `pub fn from_vec(data: Vec<T>, shape: &[usize]) -> Result<Self> {`
- 72: `pub fn scalar(v: T) -> Self {`
- 76: `pub fn downcast_f64(&self) -> Result<Vec<f64>>{`
- 80: `pub fn downcast_f32(&self) -> Result<Vec<f32>>{`
- 85: `pub fn fill(shape: &[usize], v: T) -> Self {`
- 100: `pub fn zeros(shape: &[usize]) -> Self {Self::fill(shape, T::zero())}`
- 103: `pub fn ones(shape: &[usize]) -> Self { Self::fill(shape, T::one()) }`
- 106: `pub fn zeros_like(&self) -> Self { Self::zeros(self.shape()).on_device_unchecked(self.device()) }`
- 109: `pub fn ones_like(&self) -> Self { Self::ones(self.shape()).on_device_unchecked(self.device()) }`
- 112: `pub fn fill_like(&self, v: T) -> Self { Self::fill(self.shape(), v).on_device_unchecked(self.device()) }`
- 115: `pub fn on_device_unchecked(self, dev: Device) -> Self { self.on(dev).expect(&format!("Failed to move tensor to {}",dev))}`
- 118: `pub fn arange(start: T, end: T, step: T) -> Result<Self> {`
- 133: `pub fn eye(n: usize) -> Self {`
- 141: `pub fn from_fn(shape: &[usize], mut f: impl FnMut(&[usize]) -> T) -> Self {`
- 157: `impl<T: Float> Tensor<T> {`
- 160: `pub fn sort(&self) -> Result<Self> {`
- 179: `pub fn reverse(&self) -> Result<Self> {`
- 197: `pub fn sort_desc(&self) -> Result<Self> {`
- 216: `pub fn sort_by(&self,compare: &fn(&T,&T) -> Ordering) -> Result<Self> {`
- 230: `pub fn linspace(start: T, end: T, steps: usize) -> Self {`
- 242: `pub fn rand(shape: &[usize], rng: &mut Rng) -> Self {`
- 247: `pub fn randn(shape: &[usize], rng: &mut Rng) -> Self {`
- 252: `impl<T: Element> Tensor<T> {`
- 254: `pub fn device(&self) -> Device { self.storage.device() }`
- 256: `pub fn device_str(&self) -> Option<&'static str> { T::CUDA_TYPE }`
- 258: `pub fn dtype(&self) -> &'static str { T::NAME }`
- 260: `pub fn shape(&self) -> &[usize] { self.layout.shape() }`
- 262: `pub fn strides(&self) -> &[isize] { self.layout.strides() }`
- 264: `pub fn offset(&self) -> usize { self.layout.offset() }`
- 266: `pub fn ndim(&self) -> usize { self.layout.ndim() }`
- 268: `pub fn numel(&self) -> usize { self.layout.numel() }`
- 270: `pub fn is_contiguous(&self) -> bool { self.layout.is_contiguous() }`
- 272: `pub fn layout(&self) -> &Layout { &self.layout }`
- 274: `pub fn storage(&self) -> &Storage<T> { &self.storage }`
- 277: `pub fn host_data(&self) -> Result<Cow<'_, [T]>> {`
- 296: `pub fn to_vec(&self) -> Result<Vec<T>> {`
- 301: `pub fn item(&self) -> Result<T> {`
- 307: `pub fn get(&self, index: &[usize]) -> Result<T> {`
- 317: `pub fn to_device(&self, dev: Device) -> Result<Self> {`
- 335: `pub fn on(&self,dev: Device) -> Result<Self>{`
- 340: `pub fn cpu(&self) -> Result<Self> {`
- 345: `pub fn cuda(&self, ordinal: usize) -> Result<Self> {`
- 350: `pub fn scalar_like(&self, v: T) -> Result<Self> {`
- 355: `pub fn scalar_on(v:T,dev: Device) -> Result<Self>{`
- 360: `pub fn same_device(&self, other: &Self) -> Result<()> {`
- 367: `pub fn via_host<R: Element>(&self, f: impl FnOnce(&Tensor<T>) -> Result<Tensor<R>>) -> Result<Tensor<R>> {`
- 374: `pub fn compact(&self) -> Result<Self> {`
- 386: `pub fn to_contiguous(&self) -> Result<Self> {`
- 391: `pub fn view_as(&self, layout: Layout) -> Self { Tensor { storage: self.storage.clone(), layout } }`
- 394: `pub fn reshape(&self, shape: &[isize]) -> Result<Self> {`
- 410: `pub fn flatten(&self) -> Result<Self> { self.reshape(&[self.numel() as isize]) }`
- 413: `pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> {`
- 419: `pub fn t(&self) -> Result<Self> { self.transpose(-2, -1) }`
- 424: `pub fn permute(&self, dims: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.permute(dims)?)) }`
- 427: `pub fn unsqueeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.unsqueeze(normalize_dim_inclusive(dim, self.ndim())?)))}`
- 430: `pub fn squeeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.squeeze(normalize_dim(dim, self.ndim())?)?))}`
- 433: `pub fn squeeze_all(&self) -> Result<Self> {`
- 439: `pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.broadcast_to(shape)?)) }`
- 440: `pub fn expand(&self, shape: &[usize]) -> Result<Self> { self.broadcast_to(shape) }`
- 443: `pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> { Ok(self.view_as(self.layout.narrow(normalize_dim(dim, self.ndim())?, start, len)?))}`
- 446: `pub fn select(&self, dim: isize, index: usize) -> Result<Self> { Ok(self.view_as(self.layout.select(normalize_dim(dim, self.ndim())?, index)?))}`
- 449: `pub fn index(self,index: &[isize]) -> Result<Self>{`
- 462: `pub fn slice(self,index: &[usize]) -> Result<Self>{`
- 478: `pub fn flip(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.flip(normalize_dim(dim, self.ndim())?)?))}`
- 481: `pub fn movedim_last(&self, dim: usize) -> Result<Self> {`
- 488: `pub fn map<R: Element>(&self, f: impl Fn(T) -> R + Sync + Send) -> Result<Tensor<R>> {`
- 495: `pub fn cast<U: Element>(&self) -> Result<Tensor<U>> { self.map(|x| U::from_f64(x.to_f64())) }`
- 499: `pub fn allclose(&self, other: &Self, rtol: f64, atol: f64) -> bool {`
- 512: `pub fn cat(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {`
- 537: `pub fn cat_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{`
- 545: `pub fn stack(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {`
- 554: `pub fn stack_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{`
- 563: `pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {`
- 594: `pub fn take(&self, indices: &[usize]) -> Result<Self> {`
- 601: `pub fn gather_flat(&self, indices: &[usize]) -> Result<Self> {`
- 607: `pub fn gather(&self, dim: isize, indices: &Tensor<i64>) -> Result<Self> {`
- 636: `pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {`
- 643: `pub fn chunk(&self, dim: isize, chunks: usize) -> Result<Vec<Self>> {`
- 654: `pub fn masked_select(&self, mask: &Tensor<T>) -> Result<Self> {`
- 669: `pub fn scatter(&self, dim: isize, index: &Tensor<i64>, src: &Tensor<T>) -> Result<Self> {`
- 696: `pub fn argsort(&self) -> Result<Tensor<i64>> {`
- 721: `pub fn unique(&self) -> Result<Self> {`
- 741: `pub fn topk(&self, k: usize) -> Result<(Self, Tensor<i64>)> {`
- 749: `pub fn repeat(&self, dim: isize, repeats: usize) -> Result<Self> {`
- 778: `pub fn len(&self,dim:isize) -> Result<usize>{`
- 782: `pub fn deref_as_f64(&self) -> Result<Vec<f64>>{`
- 786: `pub fn deref_as_f32(&self) -> Result<Vec<f32>>{`
- 792: `pub fn deref_as_f64<T:Float>(v:&Vec<T>) -> Vec<f64>{`
- 796: `pub fn deref_as_f32<T:Float>(v:&Vec<T>) -> Vec<f32>{`

### `src/cuda/kernels.rs`
- 3: `const SRC: &str = r#"`
- 119: `const T* A = a + bz * m * k;`
- 120: `const T* B = b + bz * k * n;`
- 146: `const T* p = a + (size_t)blockIdx.x * cols;`
- 455: `pub fn source(ctype: &str) -> String {`

### `src/cuda/mod.rs`
- 4: `mod kernels;`
- 20: `pub fn cu<E: fmt::Display>(e: E) -> TensorError {`
- 25: `pub struct Gpu {`
- 32: `fn device(ordinal: usize) -> Result<Arc<Gpu>> {`
- 33: `static DEVICES: OnceLock<Mutex<HashMap<usize, Arc<Gpu>>>> = OnceLock::new();`
- 46: `pub struct CudaStorage<T: Element> {`
- 52: `impl<T: Element> fmt::Debug for CudaStorage<T> {`
- 53: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`
- 58: `impl<T: Element> CudaStorage<T> {`
- 60: `pub fn len(&self) -> usize {`
- 65: `pub fn from_host(host: &[T], ordinal: usize) -> Result<Self> {`
- 77: `pub fn to_host(&self) -> Result<Vec<T>> {`
- 83: `pub fn func<T: Element>(dev: &Arc<Gpu>, name: &str) -> Result<CudaFunction> {`
- 101: `pub fn cstore<T: Element>(t: &Tensor<T>) -> Result<&CudaStorage<T>> {`
- 109: `pub fn wrap<T: Element>(data: CudaSlice<T>, like: &CudaStorage<T>, shape: &[usize]) -> Tensor<T> {`
- 115: `fn alloc<T: Element>(c: &CudaStorage<T>, n: usize) -> Result<CudaSlice<T>> { c.dev.stream.alloc_zeros::<T>(n.max(1)).map_err(cu) }`
- 119: `pub fn compact<T: Element>(t: &Tensor<T>) -> Result<Tensor<T>> {`
- 139: `pub fn index_select<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {`
- 159: `pub fn gather<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {`
- 178: `fn launch_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {`
- 185: `fn launch_desc_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {`
- 192: `fn launch_cmp_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize, cmp_op: i32) -> Result<()> {`
- 200: `pub fn sort<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {`
- 223: `pub fn sort_by<T: Float>(t: &Tensor<T>, compare: fn(&T, &T) -> Ordering) -> Result<Tensor<T>> {`
- 232: `pub fn sort_desc<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {`
- 256: `pub fn unary<T: Element>(t: &Tensor<T>, op: UnaryOp) -> Result<Tensor<T>> {`
- 272: `pub fn binary<T: Element>(a: &Tensor<T>, b: &Tensor<T>, op: BinaryOp, out_shape: &[usize]) -> Result<Tensor<T>> {`
- 289: `pub fn matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> Result<Tensor<T>> {`
- 315: `pub fn reduce<T: Element>(t: &Tensor<T>, dim: usize, op: ReduceOp, keepdim: bool) -> Result<Tensor<T>> {`
- 330: `const BLOCK: u32 = 256;`
- 346: `pub fn clamp<T: Element>(t: &Tensor<T>, lo: T, hi: T) -> Result<Tensor<T>> {`
- 361: `pub fn where_cond<T: Element>(cond: &Tensor<T>, a: &Tensor<T>, b: &Tensor<T>, out_shape: &[usize]) -> Result<Tensor<T>> {`
- 377: `pub fn scalar_op<T: Element>(t: &Tensor<T>, scalar: T, op: i32) -> Result<Tensor<T>> {`
- 391: `pub fn fill<T: Element>(shape: &[usize], v: T, ordinal: usize) -> Result<Tensor<T>> {`
- 409: `pub fn arange<T: Element>(start: T, end: T, step: T, ordinal: usize) -> Result<Tensor<T>> {`
- 429: `pub fn softmax<T: Float>(t: &Tensor<T>, dim: usize) -> Result<Tensor<T>> {`
- 438: `const BLOCK: usize = 256;`
- 452: `pub fn layer_norm<T: Float>(t: &Tensor<T>, eps: T) -> Result<Tensor<T>> {`
- 460: `const BLOCK: usize = 256;`
- 473: `pub fn masked_select<T: Element>(t: &Tensor<T>, mask: &Tensor<T>) -> Result<Tensor<T>> {`
- 505: `pub fn scatter<T: Element>(t: &Tensor<T>, dim: usize, index: &Tensor<i64>, src: &Tensor<T>) -> Result<Tensor<T>> {`

### `Utilities/src/device.rs`
- 1: `pub mod Device{`
- 6: `pub enum Device {`
- 11: `impl Device {`
- 12: `pub fn is_cpu(&self) -> bool {`
- 15: `pub fn is_cuda(&self) -> bool {`
- 21: `impl fmt::Display for Device {`
- 22: `fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {`

### `Utilities/src/lib.rs`
- 1: `pub mod random;`
- 2: `pub mod device;`
- 3: `pub mod misc;`
- 4: `pub mod logger;`
- 5: `pub mod pipelines;`
- 8: `pub mod Utilities{`
- 16: `pub trait Shape{`
- 17: `fn shape(&self) -> &[usize]; // Shape`
- 20: `fn ndim(&self) -> usize{`
- 25: `fn numel(&self) -> usize{`
- 30: `pub trait Storage {`
- 31: `type Elem;`
- 32: `fn len(&self) -> usize;`
- 33: `fn device(&self) -> &Device;`
- 34: `fn as_ptr(&self) -> *const Self::Elem;`
- 35: `fn as_mut_ptr(&mut self) -> *mut Self::Elem;`
- 38: `pub trait Layout {`
- 39: `fn shape(&self) -> &[usize];`
- 41: `fn strides(&self) -> &[isize];`
- 42: `fn offset(&self) -> isize; // Offset in memory/storage`
- 43: `fn is_contiguous(&self) -> bool; // Are the elems contigious in memory/storage`
- 46: `pub trait Tensor<T>: Shape + Layout + Storage + Sized + Add + Sub + Mul + Div + MinMathsContract<Self,T> + VectorOpsContract<Self,T>{`
- 47: `fn unpack(self) -> dyn Iterator<Item = T>;`
- 48: `fn reshape(&self,shape: &[usize]) -> Self; // Get a new reshaped Tensor`
- 49: `fn view(&self,shape: &[usize],strides: &[isize]) -> Self; // Get a slice`
- 50: `fn On(&mut self,dev: &Device ); // Move Tensor to a Device`
- 55: `pub trait MinMathsContract<M: Tensor<T>,T>{`
- 56: `fn Min(&self) -> T;`
- 57: `fn Max(&self) -> T;`
- 58: `fn Count(&self) -> usize;`
- 59: `fn Mag(&self) -> T;`
- 60: `fn Percentile(&self,ptile: f64) -> f64;`
- 62: `fn Mean(&self) -> f64;`
- 63: `fn Median(&self) -> f64;`
- 64: `fn Mode(&self) -> f64;`
- 66: `fn SD(&self) -> f64;`
- 67: `fn Var(&self) -> f64;`
- 69: `fn Cov(&self,other: & impl MinMathsContract<M,T>) -> f64;`
- 70: `fn Pearson_coeff(&self,other: &M) -> f64;`
- 73: `pub trait VectorOpsContract<M: Tensor<T>,T>{`
- 74: `fn Dot(&self,other: &M) -> Self;`
- 75: `fn Cross(&self,other: &M) -> Self;`
- 76: `fn Norm(&self,other: &M) -> Self;`
- 77: `fn Mag(&self,other: &M) -> Self;`
- 78: `fn Empty(&self) -> Self;`
- 79: `fn Eye(&self) -> Self;`
- 80: `fn Arange(&self,range: (T,T,T)) -> Self;`
- 81: `fn Random(&self,dim: &[usize],seed: u64) -> Self;`
- 84: `pub enum Quartile{`

### `Utilities/src/logger.rs`
- 6: `pub struct Logger{`
- 16: `pub enum t_Logger{`
- 23: `pub enum LogType{`
- 34: `pub enum OutputStream{`
- 41: `impl Logger{`
- 43: `pub fn new(ty: t_Logger,op: Option<OutputStream>,meta:Option<HashMap<String,String>>) -> Self{`
- 57: `fn flush(&mut self) {`
- 60: `pub fn LOG(&mut self,log_lvl:LogType,mssg: &str) -> Result<(),Box<dyn Error>>{`

### `Utilities/src/misc.rs`
- 1: `pub trait IntLike{}`
- 2: `pub trait FloatLike{}`
- 3: `pub trait SignedIntLike{}`
- 5: `impl IntLike for i8{}`
- 6: `impl IntLike for i16{}`
- 7: `impl IntLike for i32{}`
- 8: `impl IntLike for i64{}`
- 9: `impl IntLike for isize{}`
- 10: `impl IntLike for u8{}`
- 11: `impl IntLike for u16{}`
- 12: `impl IntLike for u32{}`
- 13: `impl IntLike for u64{}`
- 14: `impl IntLike for usize{}`
- 16: `impl FloatLike for f32{}`
- 17: `impl FloatLike for f64{}`
- 19: `impl SignedIntLike for i8{}`
- 20: `impl SignedIntLike for i16{}`
- 21: `impl SignedIntLike for i32{}`
- 22: `impl SignedIntLike for i64{}`
- 23: `impl SignedIntLike for isize{}`
- 24: `impl SignedIntLike for f32{}`
- 25: `impl SignedIntLike for f64{}`

### `Utilities/src/random.rs`
- 1: `pub mod Random{`
- 6: `pub struct Rng {`
- 10: `impl Rng {`
- 12: `pub fn seed(seed: u64) -> Self {`
- 24: `pub fn next_u64(&mut self) -> u64 {`
- 37: `pub fn uniform(&mut self) -> f64 {`
- 42: `pub fn normal(&mut self) -> f64 {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 9 bytes; 1 lines; SHA-256 `f9761b534dc66cc806b41682adc65fced5e994d7ac516d3e76dd23e26b5243de`.

```text
./target
```

### `Cargo.toml`

- 434 bytes; 14 lines; SHA-256 `39cfe19b0b2935da9d15f055db34030334c00da2a7bc28871626053fc038e8ac`.

```toml
[package]
name = "TZoR"
version = "0.1.0"
edition = "2024"

[features]
default = ["parallel","cuda"]
parallel = ["dep:rayon"]
cuda = ["dep:cudarc"]

[dependencies]
Utilities = { path = "./Utilities" }
rayon = { version = "1.8", optional = true }
cudarc = { version = "0.19.10", optional = true, default-features = false, features = [ "std", "driver", "nvrtc", "dynamic-loading", "cuda-version-from-build-system", "fallback-latest"] }
```

### `docs/autograd.md`

- 7,373 bytes; 94 lines; SHA-256 `d2fccdec908116d83a67a9873339683f13a1bdd583fdff6d4c4ea5ba5d51f9ca`.

````md
# Automatic differentiation

`TZoR::autograd::Comp<T>` wraps a floating point `Tensor<T>` in a reverse-mode computational graph. Operations on `Comp` record parent nodes and backward closures. Call `backward()` on a scalar result to accumulate gradients in leaves, then read them with `grad()`.

```rust
use TZoR::{autograd::Comp, tensor::Tensor};

fn main() -> Result<(), TZoR::error::TensorError> {
    let x = Comp::leaf(Tensor::<f32>::from_1d(vec![2.0, 3.0])?);
    let loss = x.square()?.sum_all()?;
    loss.backward()?;

    assert_eq!(loss.item()?, 13.0);
    assert_eq!(x.grad().unwrap().to_vec()?, vec![4.0, 6.0]);
    Ok(())
}
```

For non-scalar outputs, use `backward_with(gradient)` to provide the upstream gradient. Gradients accumulate; call `zero_grad()` before a new accumulation cycle when needed. Gradients are stored as `Option<Tensor<T>>`, so `None` means no gradient has been accumulated.

## Construct and inspect graph values

| API | Behavior |
| --- | --- |
| `Comp::new(data, requires_grad)` | Create a graph node with an explicit gradient flag. |
| `Comp::leaf(data)` | Create a leaf requiring gradients. |
| `Comp::constant(data)`, `Comp::non_leaf(data)` | Create graph values that do not require gradients. Despite the `non_leaf` name, this constructor has no parents and is considered a leaf by `is_leaf()`. |
| `Comp::from_op(output, parents, backward)` | Build a custom graph node; backward closure returns one optional gradient per parent. |
| `value.un(output, backward)` | Build a unary operation node. |
| `grad()` | Clone the accumulated gradient, if present. |
| `zero_grad()` | Clear the accumulated gradient. |
| `requires_grad()`, `is_leaf()` | Inspect graph state. |
| `data()` | Clone the wrapped tensor. |
| `set_data(tensor)` | Replace wrapped data after shape/device compatibility checks. |
| `shape()`, `ndim()`, `numel()`, `device()` | Inspect tensor metadata. |
| `item()`, `to_vec()` | Read tensor values. |
| `detach()` | Return a constant wrapper around the same data values, disconnected from the graph. |
| `to_device(device)` | Transfer data while returning a new graph value. |
| `lin(closure)` | Apply a tensor transformation and reuse the same closure to transform gradients. Use only for linear maps whose transpose action is represented by that closure; general nonlinear maps need a correct custom derivative. |

## Graph execution and gradient mode

- `backward()` seeds a scalar output with a unit gradient and traverses the graph in reverse topological order. The output must contain one value.
- `backward_with(gradient)` supplies an explicit output gradient, which must match the output shape/device expectations.
- `topo_sort()` returns graph nodes in topological order.
- `acc_grad(gradient)` accumulates a gradient on a node.
- `is_grad_enabled()` reports the current thread's gradient recording state.
- `no_grad(closure)` temporarily disables graph recording for the closure and restores the prior state when it exits, including during unwinding.
- `with_grad(closure)` temporarily enables graph recording and restores the prior state when it exits.
- `sgd(lr)` updates the value in place using its currently accumulated gradient and the provided learning rate. It does not clear the gradient automatically.

## Differentiable operation catalog

The following are methods on `Comp<T>` and return `Result<Comp<T>>` unless shown otherwise.

### Arithmetic and comparisons

`add`, `sub`, `mul`, `div`, `maximum`, `minimum`, `pow`, `powf`, `powi32`, `powi64`, and `where_cond(condition, a, b)` are provided. Binary elementwise operations broadcast and their gradients are reduced back to each original input shape.

`eq_t`, `neq_t`, `gt`, `lt`, `ge`, `le`, `thresh_eq_t`, and `thresh_neq_t` return constant comparison results; they do not differentiate through the comparison. Scalar arithmetic methods are `add_scalar`, `sub_scalar`, `mul_scalar`, and `div_scalar`. Unary arithmetic includes `neg`, `abs`, `square`, `clamp`, `exp`, `ln`, `sqrt`, `sin`, `cos`, `tanh`, `recip`, `floor`, and `ceil`.

Operator overloads `+`, `-`, `*`, `/` are available for `Comp` and references. Like Tensor operator overloads, they panic if an underlying fallible operation returns an error; explicit methods allow `?` propagation.

### Activations and elementwise transforms

`sigmoid`, `relu`, `lrelu(alpha)`, `rrelu(alpha)`, `prelu(alpha)`, `gelu`, `selu(lambda, alpha)`, `heavside`, `elu(alpha)`, `softplus`, `hardshrink(lambda)`, `hardtanh(min, max)`, `hardsigmoid`, `tanhshrink`, `silu`, `swish`, `softsign`, and `mish` are available. Triangular transforms are `tril(diagonal)`, `triu(diagonal)`, `lower_triangle`, `upper_triangle`, plus `alt_tril`, `alt_triu`, `alt_lower_triangle`, and `alt_upper_triangle`.

### Shape and indexing operations

`reshape`, `flatten`, `transpose`, `t`, `permute`, `unsqueeze`, `squeeze`, `squeeze_all`, `broadcast_to`, `expand`, `flip`, `narrow`, `select`, `split`, `cat`, `cat_with`, `stack`, `stack_with`, and `index_select` propagate gradients through views/gathers or corresponding reverse scatter/split operations.

### Reductions and statistics

`sum`, `mean`, `max`, `min`, `prod`, `sum_all`, `mean_all`, `max_all`, `min_all`, `prod_all`, `range`, `range_all`, `percentile`, `p99`, `p95`, `p90`, `percentile_all`, `p99_all`, `p95_all`, `p90_all`, `median`, `median_all`, `quartile`, `quartile_all`, `iqr`, `iqr_all`, `var`, `std`, `var_all`, `std_all`, `coeff_of_var`, `coeff_of_var_all`, `mag`, `cov`, `pearson`, `corr`, `cov_matrix`, `corrcoef`, `corr_mat`, `skewness`, `kurtosis`, `skewness_all`, and `kurtosis_all` are implemented. Reduction methods generally take an `isize` dimension and `keepdim` flag. Extrema ties share the gradient equally.

### Linear algebra and normalization

`matmul_nd`, `matmul`, `dot`, `cross`, `outer`, `diag`, `trace`, `inv`, `det`, `solve`, `norm`, `normalize`, `cosine_similarity`, `pdim_dist`, `manhatten`, `euclidean`, `softmax`, `logsumexp`, `log_softmax`, and `layer_norm` are available. Matrix and norm gradients are implemented in the corresponding backward closures.

## Backward helpers

The module also exports helper functions used to align gradient shapes and construct reverse-operation data:

- `unbroadcast(gradient, input_shape)`: sum away added leading axes and expanded singleton axes.
- `expand_to(gradient, shape)`: broadcast and materialize to the requested shape.
- `keep(gradient, dim, keepdim)`: restore a reduced dimension when needed.
- `rows_to_tensor(data, shape, dim)`: reconstruct tensor data after moving a dimension to the last axis.
- `split_ratio(a, b, greater)`: create an even split mask for max/min gradient routing.

These are public but primarily serve operation implementations and custom backward functions.

## Gradient and API limitations

Autograd currently requires `T: Float`, so integer tensors cannot be wrapped in `Comp`. Comparisons are nondifferentiable constants. Nonsmooth functions use the derivatives encoded by their implementation (for example, floor and ceil return zero gradients). `no_grad`/`with_grad` state is thread-local. Some convenience percentiles should be checked against their explicit `percentile` equivalent: the current `Comp::p95()` and `Comp::p90()` implementations call percentile 99, so use `percentile(95.0, ...)` or `percentile(90.0, ...)` for those values.
````

### `docs/dtype.md`

- 4,015 bytes; 82 lines; SHA-256 `8d24002843b7043cf54aad5e1afd969e27898c2eadb8e52c771a6e295e172919`.

````md
# Dtypes and numeric traits

The dtype module defines the numeric contracts required by tensors and lists the built-in Rust types that implement them. The library uses Rust's element type as the tensor dtype: `Tensor<f32>` stores `f32` elements, and so on. There is no runtime dtype conversion implicit in arithmetic.

```rust
use TZoR::{dtype::{Element, Float, _Element}, tensor::Tensor};

fn main() -> Result<(), TZoR::error::TensorError> {
    let x = Tensor::<f32>::from_1d(vec![1.0, 4.0, 9.0])?;
    let y = x.sqrt()?;
    assert_eq!(y.dtype(), "f32");
    assert_eq!(y.to_vec()?, vec![1.0, 2.0, 3.0]);
    Ok(())
}
```

## Built-in types

All listed types implement `_Element`. Signed and unsigned integers also implement `Element`. Only `f32` and `f64` implement `Float`.

| Rust type | `_Element` | `Element` | `Float` | CUDA type mapping |
| --- | --- | --- | --- | --- |
| `f32`, `f64` | yes | yes | yes | `float`, `double` |
| `i8`, `i16`, `i32`, `i64`, `isize` | yes | yes | no | none |
| `u8`, `u16`, `u32`, `u64`, `usize` | yes | no | no | none |

CUDA eligibility also requires the element type to satisfy `DeviceElem`. With the `cuda` feature, that blanket implementation requires `cudarc::driver::DeviceRepr + ValidAsZeroBits + Unpin`. In this implementation only floating point types advertise a CUDA type name. Device support and individual kernel coverage can vary by operation; consult [Storage](storage.md).

## Traits

### `DeviceElem`

Marker trait for element types eligible for device allocation. With CUDA disabled it has a blanket implementation for every type. With CUDA enabled its blanket implementation uses the `cudarc` device representation and zero-bit validity bounds.

### `_Element`

Base element contract used by `Tensor<T>`. It requires `Copy`, `Send`, `Sync`, `'static`, ordering, debug/display support, arithmetic and assignment arithmetic, and `DeviceElem`.

Associated constants:

- `NAME`: Rust-like type name returned by `Tensor::dtype()`.
- `CUDA_TYPE`: CUDA spelling when supported; otherwise `None`.

Methods:

- `zero`, `one`: additive and multiplicative identity.
- `lowest`, `highest`: lowest and highest representable bounds (infinity for floats).
- `from_f64`, `to_f64`, `from_f32`, `to_f32`: scalar conversion helpers. Integer conversions use Rust's `as` cast behavior.
- `max`, `min`, `clamp`: ordered scalar helpers.
- `map`: apply a scalar closure to one value.

The leading underscore is part of the public trait name.

### `Element`

Extends `_Element` with unary negation and provides:

- `abs`: absolute value by negating values below zero.
- `sign`: returns `-1` below zero and `1` otherwise, including zero.

The unsigned integer implementations do not implement this trait.

### `Float`

Extends `Element` with floating point operations. Implemented for `f32` and `f64`:

- `epsilon`
- `exp`, `ln`, `log(base)`, `sqrt`
- `sin`, `cos`, `tanh`
- `powf(exponent)`
- `square`, `cube`
- `floor`, `ceil`, `is_nan`

Tensor neural network operations, statistics that require division, and autograd are generally bounded by `Float`; integer tensors still support a broad set of construction, indexing and elementwise arithmetic operations.

## `Dtype<T>`

`Dtype<T>` is a public enum with `dim1(T)`, `dim2(T, T)` and `dim3(T, T, T)` variants. It is declared in the dtype module but is not used as the tensor's runtime dtype descriptor. Tensor rank and element type are represented separately by the `Tensor<T>` element parameter and layout shape.

## Implementing a custom element type

Implement `_Element` for custom values that satisfy its bounds, then `Element` if the type supports negation. `Float` is intended for real-valued types and requires implementations of all transcendental methods. The current constructors and operations rely on these methods for numeric conversion and arithmetic. For CUDA builds, also satisfy `DeviceElem`; custom types will need a valid device representation, and kernels may still only support built-in CUDA type names.
````

### `docs/layout.md`

- 3,669 bytes; 52 lines; SHA-256 `4f28c49d78be944d243f785cf01985fdd03fc4c8101380f9e1c52511de7f1351`.

````md
# Layouts and strided views

`TZoR::layout::Layout` maps an N-dimensional logical tensor index to a linear storage offset. A layout stores `shape`, signed `strides`, and a base `offset`. For a logical index `i`, the storage position is `offset + Σ(i[d] * strides[d])`. The tensor then reads that position from its backing `Storage`.

The layout is public so it can be inspected and used in low-level view construction. `Tensor::from_comp` and `Tensor::view_as` do not check that all computed positions are inside the storage allocation; construct such layouts only when their bounds are known to be valid.

## Build and inspect layouts

```rust
use TZoR::layout::Layout;

fn main() -> Result<(), TZoR::error::TensorError> {
    let row_major = Layout::contiguous(&[2, 3]);
    assert_eq!(row_major.shape(), &[2, 3]);
    assert_eq!(row_major.strides(), &[3, 1]);
    assert!(row_major.is_contiguous());

    let transposed = row_major.transpose(0, 1)?;
    assert_eq!(transposed.shape(), &[3, 2]);
    assert_eq!(transposed.strides(), &[1, 3]);
    Ok(())
}
```

`contiguous_strides(shape)` computes row-major strides. `Layout::new(shape, strides, offset)` validates only that shape and stride ranks match. Accessors are `shape()`, `strides()`, `offset()`, `ndim()`, `numel()`, and `is_contiguous()`.

## Transform operations

| API | Behavior |
| --- | --- |
| `reshape(new_shape)` | Return a contiguous-compatible shape view with the same element count; noncontiguous layouts are rejected. |
| `permute(dims)` | Reorder axes. `dims` must be a permutation of `0..ndim`. |
| `transpose(d0, d1)` | Swap two axes. |
| `broadcast_to(target)` | Expand singleton or leading dimensions by assigning zero strides. The target rank cannot be smaller. |
| `narrow(dim, start, len)` | Restrict a dimension to a subrange, updating shape and offset. |
| `select(dim, index)` | Select a length-one range then remove the selected axis. |
| `unsqueeze(dim)` | Insert a singleton axis and choose the corresponding stride. |
| `squeeze(dim)` | Remove an axis only if its size is one. |
| `flip(dim)` | Reverse a dimension by moving the offset to its last element and negating its stride. |
| `offsets()` | Return a `StridedIter` over the storage offsets for elements in logical iteration order. |

Dimension helpers accept zero-based unsigned indices at this level. `normalize_dim(dim, ndim)` converts a valid signed dimension (including negative values) into an unsigned index. `normalize_dim_inclusive` also allows the insertion point equal to `ndim`, as needed for `unsqueeze`. Invalid dimensions return `TensorError::InvalidDim`.

`broadcast_shapes(a, b)` computes right-aligned broadcast shape. Trailing dimensions must match or one must be `1`; incompatible shapes return `ShapeMismatch`.

## Contiguity and iteration

`is_contiguous()` compares strides against row-major expectations while ignoring stride differences for size-one axes. A transposed, narrowed, broadcast, or flipped layout may not be contiguous. Broadcast axes use a stride of zero; flipped axes use negative strides.

`StridedIter` implements `Iterator<Item = usize>`. Each item is the linear offset of the next logical element. It also exposes `size_hint`, `all`, and `any` through the iterator interface. Iteration order is row-major over logical indices, regardless of the backing strides.

Tensor view methods use these layout operations to share the original storage: `reshape`, `transpose`/`t`, `permute`, `unsqueeze`, `squeeze`, `broadcast_to`/`expand`, `narrow`, `select`, and `flip`. A layout view does not copy elements. Call `Tensor::compact()` or `to_contiguous()` to materialize a contiguous copy.
````

### `docs/storage.md`

- 4,255 bytes; 76 lines; SHA-256 `24dc0ae2f286d8fd1fcba8365e83b6142d1260915836dea42d8bffc6e2669917`.

````md
# Storage and devices

`TZoR::storage::Storage<T>` represents a tensor's backing allocation. A tensor combines shared storage with a `Layout`; storage holds values, while layout determines how logical indices map into that allocation. `Tensor::clone()` shares storage through `Arc`.

## Storage variants

```rust
use TZoR::tensor::Tensor;

fn main() -> Result<(), TZoR::error::TensorError> {
    let x = Tensor::<f32>::from_1d(vec![2.0, 4.0, 6.0])?;
    assert_eq!(x.storage().len(), 3);
    assert_eq!(x.storage().as_cpu(), Some(&[2.0, 4.0, 6.0][..]));
    Ok(())
}
```

With the `cuda` feature disabled, `Storage<T>` has the `Cpu(Vec<T>)` variant. When CUDA is enabled it also has `Cuda(CudaStorage<T>)`.

| API | Behavior |
| --- | --- |
| `len()` | Number of allocated elements in the storage, not necessarily the number of values in a view. |
| `is_empty()` | Whether allocation length is zero. |
| `device()` | Returns `Utilities::device::Device::Device::Cpu` or `Cuda(ordinal)`. |
| `as_cpu()` | Returns `Some(&[T])` for CPU storage and `None` for CUDA storage. |
| `as_ptr()` | CPU allocation pointer; returns a null pointer for CUDA storage. It is an allocation pointer, not a logical view pointer. |
| `Tensor::storage()` | Borrow the storage handle. |
| `Tensor::host_data()` | Return logical tensor values on host, borrowing contiguous CPU data when possible and otherwise creating an owned copy. |
| `Tensor::to_vec()` | Copy logical values into a `Vec<T>` on host. |

`Storage::Cpu` and `Storage::Cuda` are public enum variants, but directly constructing custom `Storage` and `Layout` pairs is low level. `Tensor::from_comp` does not validate that a layout's reachable offsets fit the allocation.

## Device API

The companion crate's device enum is `Utilities::device::Device::Device`:

```rust
use TZoR::tensor::Tensor;
use Utilities::device::Device::Device;

fn main() -> Result<(), TZoR::error::TensorError> {
    let x = Tensor::<f32>::from_vec(vec![1.0; 4], &[2, 2])?;
    let cpu_x = x.to_device(Device::Cpu)?;
    assert!(cpu_x.device().is_cpu());
    Ok(())
}
```

Because this example names the companion crate directly, add `Utilities = { path = "/path/to/TZoR/Utilities" }` alongside `TZoR` in the application's dependencies, as described in [Utilities](utilities.md).

Variants are `Cpu` and `Cuda(usize)`. Methods `is_cpu()` and `is_cuda()` inspect the kind. Display formatting is `cpu` and `cuda:<ordinal>`.

Tensor transfer helpers:

- `to_device(device)` and alias `on(device)` return a fallible transfer.
- `cpu()` returns a CPU copy.
- `cuda(ordinal)` requests a CUDA ordinal; it only works when the crate is built with the `cuda` feature and a compatible runtime/device setup is available.
- `on_device_unchecked(device)` consumes the tensor and panics if `on` fails. Prefer the fallible methods in application code.
- `same_device(other)` checks for a device mismatch before joint operations.
- `scalar_on(value, device)` and `scalar_like(value)` create scalar tensors on a selected or matching device.

Some operations call `via_host` and perform work on CPU before returning a tensor to its original device. Host transfers can be expensive. Consult the operation descriptions and benchmark the actual workloads before relying on device residency for performance.

## Features and element support

`cuda` is a default feature in the current manifest. To build a CPU-only dependency, disable default features:

```toml
TZoR = { path = "/path/to/TZoR", default-features = false }
```

The `dtype::Float` implementations for `f32` and `f64` provide the CUDA type identifiers `float` and `double`. Integer element types do not currently expose CUDA type identifiers. CUDA support also depends on external driver/runtime availability and on the relevant kernel being implemented.

## Pointer and lifetime caution

`as_ptr()` exposes a raw pointer to CPU allocation memory and gives no ownership or mutation guarantees beyond the borrowed storage's lifetime. For a sliced, transposed, flipped or broadcast view, pointer arithmetic alone does not describe the logical tensor; use the view's layout metadata and `host_data`/`to_vec` when a logical sequence is needed. A CUDA storage pointer is not exposed through this method.
````

### `docs/support-modules.md`

- 5,389 bytes; 77 lines; SHA-256 `b91a2479717a977a507e2f988697c5f3dd66aff3699abd44fd6d168a3410b08f`.

````md
# Support modules

This guide records the remaining public support APIs in the root crate: errors, display formatting, parallel helpers and CUDA backend functions. Most CUDA functions are implementation building blocks used by `Tensor` operations; normal application code should prefer the higher-level methods in [Tensor and tensor operations](tensor-and-ops.md).

## Errors

`TZoR::error` exports `TensorError`, `Result<T>` and `TensorResult<T>`. Both aliases are `std::result::Result<T, TensorError>`.

| Variant | Meaning |
| --- | --- |
| `ShapeMismatch { op, lhs, rhs }` | Operation could not reconcile operand shapes. |
| `InvalidShape(message)` | Invalid shape, layout or indexing request. |
| `InvalidDim { dim, ndim }` | Dimension is outside the valid range for the rank. |
| `DeviceMismatch { lhs, rhs }` | Operation requires tensors on a shared device. |
| `Unsupported(message)` | Requested type or operation is unsupported. |
| `Cuda(message)` | CUDA setup, compilation or execution failed. |
| `Custom(message)` | Operation-specific error. |

`TensorError` implements `Debug`, `Display`, and `std::error::Error`.

## Display formatting

`Tensor<T>` implements `Display` and `Debug`. Formatting prints a nested representation followed by shape, dtype, and device metadata. Large axes are abbreviated in the formatted representation. `Tensor::rprint(&tensor)` writes an untruncated nested representation to standard output and returns `Result<(), Box<dyn Error>>`; it may transfer CUDA values to host first.

```rust
use TZoR::tensor::Tensor;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let x = Tensor::<i32>::from_2d(vec![vec![1, 2], vec![3, 4]])?;
    println!("{x}");
    Tensor::rprint(&x)?;
    Ok(())
}
```

## Parallel helpers

`TZoR::par` provides slice/range helpers. When the `parallel` feature is enabled, these use Rayon; without it, they run serially.

| API | Behavior |
| --- | --- |
| `map_slice(src, f)` | Map over a borrowed slice into a `Vec`. |
| `map_range(len, f)` | Map indices `0..len` into a `Vec`. |
| `zip_slices(a, b, f)` | Zip corresponding slice values through a closure. |
| `for_each_row(out, row_len, work_per_row, f)` | Mutably process output in row chunks, partitioning rows for parallel work. |
| `reduce(data, init, f)` | Fold values from an initial accumulator. |
| `sort(data)`, `sort_by(data, compare)`, `reverse(data)` | Mutate a slice in order. |
| `argmin(data)`, `argmax(data)` | Return the index of an extremum. |

These helpers are public but expose execution details used by tensor kernels. Generic closures and data types must satisfy the listed thread-safety bounds in their Rust signatures.

## CUDA backend

The `TZoR::cuda` module exists only with the `cuda` Cargo feature. It depends on `cudarc`, a compatible CUDA driver/device, and NVRTC for runtime kernel compilation. The module exposes:

- `cu(error)`: convert a displayable error to `TensorError::Cuda`.
- `Gpu`: shared context and stream wrapper. `ctx` and `stream` are public; loaded modules are cached internally.
- `CudaStorage<T>`: device buffer with public `data`, `dev`, and `ordinal`; methods are `len()`, `from_host(slice, ordinal)`, and `to_host()`.
- `func(device, kernel_name)`: compile/load the dtype's kernel module and resolve a function.
- `cstore(tensor)`: borrow CUDA storage or return a device mismatch error.
- `wrap(data, like, shape)`: wrap a CUDA buffer as a contiguous tensor on the same device. Caller must supply a matching element count.
- `compact(tensor)`: materialize a strided device view into a dense buffer.
- `index_select(tensor, dim, indices, output_shape)` and `gather(tensor, dim, indices, output_shape)`: device gather helpers.
- `sort`, `sort_by`, `sort_desc`: device merge sort for floating point tensors.
- `unary(tensor, UnaryOp)`, `binary(a, b, BinaryOp, output_shape)`, `scalar_op(tensor, scalar, op_code)`: low-level elementwise kernels.
- `matmul(a, b, batch_shape, m, k, n)`: low-level matrix multiplication kernel.
- `reduce(tensor, dim, ReduceOp, keepdim)`: sum/min/max kernel reduction.
- `clamp(tensor, lo, hi)`, `where_cond(condition, a, b, output_shape)`: low-level selection kernels.
- `fill(shape, value, ordinal)`, `arange(start, end, step, ordinal)`: create device tensors.
- `softmax(tensor, dim)`, `layer_norm(tensor, epsilon)`: device normalization kernels.
- `masked_select(tensor, mask)`, `scatter(tensor, dim, indices, source)`: device selection and indexed update helpers.

The `cuda::kernels::source(ctype)` helper generates CUDA source for an element type; the `kernels` module itself is private, so that function is not reachable as part of the external Rust API. Direct calls to the public backend functions require CUDA-specific types from `cudarc`; use `Tensor` methods for ordinary tensor work.

## Module exports

The root crate declares `display`, `dtype`, `error`, `tensor`, `storage`, `layout`, `par`, `ops_elementwise`, `ops_linalg`, `ops_stats`, and `autograd`, plus feature-gated `cuda`. It also declares a root `random` module, but there is no `src/random.rs` or `src/random/mod.rs` in the current checkout, so that declaration cannot currently resolve; use `Utilities::random::Random::Rng` from the companion crate instead. APIs in the operation modules are implemented as inherent `Tensor` methods and are cataloged in [Tensor and tensor operations](tensor-and-ops.md).
````

### `docs/tensor-and-ops.md`

- 12,088 bytes; 141 lines; SHA-256 `c04676c35b785bacb6ef86544545936274e57f1e90e3dca09bfc258bdd7a6f08`.

````md
# Tensor and tensor operations

This guide covers `TZoR::tensor::Tensor<T>` and methods implemented across `tensor`, `ops_elementwise`, `ops_stats`, and `ops_linalg`. `Tensor<T>` has public `storage` and `layout` fields; it owns a shared backing storage handle (`Arc`) and a layout. Cloning a tensor is cheap; view methods can share the same storage. Materializing methods such as `compact` create new contiguous storage.

Methods that can fail return `Result<T, TensorError>` (or its alias `TensorResult<T>`). Dimension arguments are usually `isize`, accept negative indexing, and are checked against rank. Arithmetic between tensors uses right-aligned broadcasting when dimensions are equal or one is `1`.

## Create and inspect

```rust
use TZoR::tensor::Tensor;

fn main() -> Result<(), TZoR::error::TensorError> {
    let x = Tensor::<f32>::from_vec(vec![1.0, 2.0, 3.0, 4.0, 5.0, 6.0], &[2, 3])?;
    assert_eq!(x.shape(), &[2, 3]);
    assert_eq!(x.strides(), &[3, 1]);
    assert_eq!(x.get(&[1, 2])?, 6.0);
    assert_eq!(x.to_vec()?, vec![1.0, 2.0, 3.0, 4.0, 5.0, 6.0]);
    Ok(())
}
```

Constructors and generators:

| API | Behavior |
| --- | --- |
| `from_comp(storage, layout)` | Build directly from storage and layout. Caller must ensure the layout addresses valid storage. |
| `from_1d(Vec<T>)`, `from_2d(Vec<Vec<T>>)`, `from_3d(Vec<Vec<Vec<T>>>)` | Build from nested vectors; nested dimensions must be nonempty and consistent for rank 2/3. |
| `from_vec(data, shape)` | Build a contiguous tensor; element count must equal the shape product. |
| `scalar(value)` | Rank-zero, one-element CPU tensor. |
| `fill(shape, value)`, `zeros(shape)`, `ones(shape)` | Construct a filled tensor. `zeros_like`, `ones_like`, `fill_like` match the current tensor's shape and device. |
| `arange(start, end, step)` | Half-open sequence, supporting positive or negative nonzero steps. |
| `eye(n)` | `n × n` identity matrix. |
| `from_fn(shape, closure)` | Call the closure for each row-major multi-index. |
| `linspace(start, end, steps)` | `steps` evenly spaced values including endpoints where possible. |
| `rand(shape, rng)`, `randn(shape, rng)` | Uniform `[0, 1)` or standard normal values using `Utilities::random::Random::Rng`. |

With the `cuda` feature enabled, `fill`, `zeros`, `ones`, `arange`, and `linspace` have CUDA-specific code paths for floating point types, and these paths target CUDA ordinal 0. `from_vec`, nested-vector constructors, `from_fn`, and `eye` build CPU storage. If you need CPU-only behavior, disable default features as described in the root README, or construct values with a CPU constructor and explicitly select the target device.

Inspection/data APIs: `device`, `device_str`, `dtype`, `shape`, `strides`, `offset`, `ndim`, `numel`, `is_contiguous`, `layout`, `storage`, `host_data`, `to_vec`, `item`, `get`, `len(dim)`, `downcast_f32`, `downcast_f64`, `deref_as_f32`, and `deref_as_f64`. The free helper functions `tensor::deref_as_f32(&Vec<T>)` and `tensor::deref_as_f64(&Vec<T>)` convert vectors of floating point values to the requested output type. `host_data` returns a `Cow<[T]>` and gathers noncontiguous or CUDA values to host memory. `item` requires exactly one element. `get` requires one in-bounds index per dimension.

## Device, copies and views

| API | Behavior |
| --- | --- |
| `to_device(device)`, `on(device)` | Return a tensor on the requested device. `on` is an alias. |
| `cpu()` | Copy/move to CPU. |
| `cuda(ordinal)` | Copy/move to a CUDA ordinal when compiled with CUDA. |
| `on_device_unchecked(device)` | Consuming convenience method that panics if transfer fails. |
| `scalar_like(value)`, `scalar_on(value, device)` | Create a scalar on a related or explicit device. |
| `same_device(other)` | Validate that two tensors share a device. |
| `via_host(closure)` | Run a fallible transformation through host-backed tensor data and move the result back to the original device. |
| `compact()`, `to_contiguous()` | Materialize logical elements in contiguous order. |
| `view_as(layout)` | Create a shared-storage view with the provided layout. |
| `reshape(shape: &[isize])`, `flatten()` | Change shape; `-1` can infer one dimension. Reshape requires a compatible element count and contiguous-compatible layout. |
| `transpose(d0, d1)`, `t()` | Swap dimensions; `t()` swaps the last two dimensions. |
| `permute(dims)` | Reorder dimensions. |
| `unsqueeze(dim)`, `squeeze(dim)`, `squeeze_all()` | Insert or remove singleton dimensions. |
| `broadcast_to(shape)`, `expand(shape)` | Make a zero-stride broadcast view. |
| `narrow(dim, start, len)`, `select(dim, index)` | Return a range view or a single-index view with that dimension removed. |
| `index(indices)`, `slice(indices)` | Consuming indexing helpers; `index` accepts signed indices, while `slice` uses unsigned indices. See the implementation for the sentinel rules. |
| `flip(dim)`, `movedim_last(dim)` | Reverse a dimension view or move a dimension to the last position. |
| `map(closure)`, `cast<U>()` | Elementwise conversion into a newly built tensor. `cast` converts through `f64`. |
| `allclose(other, rtol, atol)` | Compare values with relative and absolute tolerances. |

## Combine, select and reorder values

`cat(tensors, dim)` concatenates tensors along an existing dimension. `cat_with` prepends `self` to the input list. `stack(tensors, dim)` inserts a dimension and concatenates; `stack_with` also includes `self`. `split(dim, size)` splits into sections of at most `size`; `chunk(dim, chunks)` requests a number of sections. `repeat(dim, repeats)` repeats along one dimension.

Selection/indexing methods:

- `index_select(dim, indices)` gathers slices in the requested order.
- `take(indices)` gathers from a flattened tensor; `gather_flat(indices)` is the corresponding explicit name.
- `gather(dim, indices)` uses an integer index tensor (`Tensor<i64>`) to gather along a dimension.
- `masked_select(mask)` selects elements where the mask is nonzero/true according to the implementation.
- `scatter(dim, index, src)` writes source values at indices into a result.
- `argsort()` returns indices as `Tensor<i64>`; `sort()`, `sort_desc()`, `sort_by(compare)`, and `reverse()` return sorted/reversed flattened tensors.
- `unique()` returns unique values; `topk(k)` returns `(values, indices)`.

## Elementwise operations

The following operations are methods on `Tensor<T>` (from `ops_elementwise`). Most return a tensor and can fail due to incompatible broadcast shapes or device mismatch.

The public operation tags are `UnaryOp::{Neg, Abs, Exp, Ln, Sqrt, Sin, Cos, Tanh, Sigmoid, Relu, Recip, Square, Gelu, Floor, Ceil}` and `BinaryOp::{Add, Sub, Mul, Div, Max, Min, Eq, Neq, Gt, Lt, Ge, Le, Pow}`. They are passed to the generic `unary_with`, `zip_with`, and `scalar_op` kernels as descriptive tags; the supplied closure defines the computed value.

| Group | APIs |
| --- | --- |
| Generic kernels | `unary_with(op, closure)`, `zip_with(rhs, op, closure)`, `scalar_op(value, op, closure)`, `map(closure)`, `count()` |
| Arithmetic | `add`, `sub`, `mul`, `div`, `add_scalar`, `sub_scalar`, `mul_scalar`, `div_scalar`, `neg` |
| Bounds and comparisons | `abs`, `clamp(lo, hi)`, `maximum`, `minimum`, `eq_t`, `neq_t`, `gt`, `lt`, `ge`, `le`, `thresh_eq_t`, `thresh_neq_t`, `where_cond(a, b)` |
| Scalar powers | `square`, `pow(rhs)`, `powf(e)`, `powi32(n)`, `powi64(n)`, `recip` |
| Elementary functions | `exp`, `ln`, `sqrt`, `sin`, `cos`, `tanh`, `floor`, `ceil`, `sign` |
| Activations | `sigmoid`, `relu`, `lrelu(alpha)`, `rrelu(alpha)`, `prelu(alpha)`, `gelu`, `selu(lambda, alpha)`, `heavside`, `elu(alpha)`, `softplus`, `hardshrink(lambda)`, `hardtanh(min, max)`, `hardsigmoid`, `tanhshrink`, `silu`, `swish`, `softsign`, `mish` |
| Triangular masks | `tril(diagonal)`, `triu(diagonal)`, `lower_triangle`, `upper_triangle`, and alternate forms `alt_tril`, `alt_triu`, `alt_lower_triangle`, `alt_upper_triangle` |
| Predicates | `all(closure)`, `any(closure)` |

The overloaded `+`, `-`, `*`, `/` operators are available for owned and borrowed tensors where their trait implementations apply. Operator overloads call fallible methods internally and panic if the operation fails; use the named methods when errors should be propagated.

```rust
use TZoR::tensor::Tensor;

fn main() -> Result<(), TZoR::error::TensorError> {
    let x = Tensor::<f32>::from_vec(vec![-2.0, 1.0, 3.0], &[3])?;
    let y = x.relu()?.mul_scalar(2.0)?;
    assert_eq!(y.to_vec()?, vec![0.0, 2.0, 6.0]);
    Ok(())
}
```

## Reductions and statistics

Dimension reductions take `(dim: isize, keepdim: bool)` unless noted. Their `_all` variants reduce all values and usually return a scalar `T` rather than a rank-zero tensor.

| Group | APIs |
| --- | --- |
| Basic reductions | `sum`, `max`, `min`, `prod`, `mean`, `argmax`, `argmin`; `_all` variants for sum/max/min/prod/mean |
| Order statistics | `median`, `quartile(dim, Quartile)`, `percentile(p, dim, keepdim)`, `p99`, `p95`, `p90`; `_all` forms; `mode`, `mode_all` |
| Spread | `range(dim)`, `range_all`, `iqr(dim)`, `iqr_all`, `var(dim, keepdim, is_sample)`, `std(dim, keepdim, is_sample)`, `var_all(is_sample)`, `std_all(is_sample)`, `coeff_of_var`, `coeff_of_var_all` |
| Magnitude and relation | `mag`, `cov(other)`, `pearson(other)`, `corr(other)`, `cov_matrix`, `corrcoef`, `corr_mat` |
| Shape statistics | `skewness`, `kurtosis`, `skewness_all(is_sample, dim)`, `kurtosis_all(is_sample, dim)` |

`Quartile` is `Utilities::Utilities::Quartile` with `Q1`, `Q2`, `Q3`, and `Q(u8)` (the latter is clamped to 0–100). Percentile arguments use a 0–100 scale. Sample variance/std use `is_sample = true`.

`ReduceOp::{Sum, Max, Min}` selects the built-in `reduce_op`. The generic `reduce_with(dim, keepdim, closure)` gathers each reduction slice and calls the closure, returning a tensor whose element type may differ from the input. `median`, quartiles, percentiles, mode, and product use this host-backed reduction path in the current implementation.

## Linear algebra and neural network operations

| Group | APIs |
| --- | --- |
| Matrix/vector | `matmul(rhs)`, `dot(rhs)`, `cross(rhs)`, `outer(rhs)`, `diag()`, `trace()` |
| Matrix solves | `solve(rhs)`, `inv()`, `det()`; `is_linear_check`, `is_square_check`, `is_cubic_check`, `is_nthbic_check` return validated dimensions; boolean `is_linear`, `is_square`, `is_cubic`, `is_nthbic` checks |
| Convolution/pooling | `conv2d(weight, bias, stride, padding)`, `conv2d_backward`, `max_pool2d_with_indices`, `max_pool2d_backward`, `avg_pool2d`, `avg_pool2d_backward` |
| Norms/distances | `norm(p, dim, keepdim)`, `normalize(dim)`, `cosine_similarity(rhs, dim)`, `pdim_dist(other, p, dim, keepdim)`, `manhatten(other, dim)`, `euclidean(other, dim)` |
| Normalization/probability | `softmax(dim)`, `logsumexp(dim, keepdim)`, `log_softmax(dim)`, `layer_norm(eps)` |

Convolution and pooling expect image-like tensors as specified by the implementation (NCHW input and OIHW convolution weights). Stride and padding are `(height, width)` pairs. `conv2d_backward` returns gradients for input, weight and bias. Pooling backward helpers accept the output gradient and, for max pooling, the indices from the forward operation. Review `src/ops_linalg.rs` for exact shape conventions.

The module also exposes `gauss_jordan(lhs, lhs_width, rhs, rhs_width) -> Option<T>`, a low-level in-place elimination helper over flat mutable slices. It returns `None` when a pivot cannot be used, otherwise the determinant-like accumulated pivot product; callers are responsible for supplying compatible buffers and dimensions.

## Errors and behavior notes

`TensorError` variants include `ShapeMismatch`, `InvalidShape`, `InvalidDim`, `DeviceMismatch`, `Unsupported`, `Cuda`, and `Custom`. Errors are returned for invalid shapes, ranks, devices and unsupported paths. `eye`, `from_fn`, and some convenience generators unwrap internally for shapes they assume are valid. CUDA support is optional and operator coverage depends on the element type and kernel implementation.
````

### `docs/utilities.md`

- 4,672 bytes; 90 lines; SHA-256 `361bd79ba33e468006f7fd5703ef45e98f3a1af30279d4aaadc051238046f675`.

````md
# Utilities

The repository includes a companion package, `Utilities`, and the main `TZoR` package also exposes a nested `TZoR::Utilities::Utilities` contract module. The companion package provides device descriptors, a small random number generator, marker traits and a logger. The nested contract module defines traits describing shape, storage, layout, tensor, and statistical/vector operations.

## Add the companion crate

`TZoR` already depends on `Utilities` internally. Add it as a direct dependency if application code imports its modules directly:

```toml
[dependencies]
TZoR = { path = "/path/to/TZoR" }
Utilities = { path = "/path/to/TZoR/Utilities" }
```

## Device descriptor

`Utilities::device::Device::Device` has two variants: `Cpu` and `Cuda(usize)`. Methods `is_cpu()` and `is_cuda()` check the variant. `Display` formats devices as `cpu` and `cuda:<ordinal>`. The TZoR crate exposes this type through `Tensor::device()` and accepts it in transfer methods. See [Storage](storage.md).

```rust
use Utilities::device::Device::Device;

let cpu = Device::Cpu;
assert!(cpu.is_cpu());
assert_eq!(cpu.to_string(), "cpu");
```

## Random number generator

`Utilities::random::Random::Rng` is a deterministic stateful generator. It uses a Xoshiro-family generator seeded from one `u64` and offers:

- `Rng::seed(seed)`: initialize generator state.
- `next_u64()`: next 64-bit value.
- `uniform()`: `f64` in `[0, 1)`.
- `normal()`: approximate standard normal `f64` generated with the Box–Muller transform.

```rust
use Utilities::random::Random::Rng;

let mut rng = Rng::seed(42);
let u = rng.uniform();
let z = rng.normal();
assert!((0.0..1.0).contains(&u));
println!("sample: {z}");
```

`Tensor<f32/f64>::rand(shape, &mut rng)` and `randn(shape, &mut rng)` use this generator and cast each sample into the tensor element type.

## Marker traits

`Utilities::misc` defines marker traits with no methods:

- `IntLike`: implemented for `i8`, `i16`, `i32`, `i64`, `isize`, `u8`, `u16`, `u32`, `u64`, and `usize`.
- `SignedIntLike`: implemented for signed integer types above and `f32`/`f64`.
- `FloatLike`: implemented for `f32` and `f64`.

These traits can be used as bounds in generic application code; the main tensor API uses its own `dtype::{_Element, Element, Float}` traits.

## Logger

`Utilities::logger` provides:

- `t_Logger::Frequency(n)`: configure a message-count flush threshold.
- `t_Logger::Size(n)`: configure a buffer-size threshold.
- `t_Logger::SizedFrequent(size, frequency)`: configure both thresholds.
- `LogType`: `Warn`, `Info`, `Error`, `Success`, `Debug`, `Trace`, and `Log` labels.
- `OutputStream`: `File(String)`, `Window(usize)`, and `FD(u16)` output selection.
- `Logger::new(mode, output, metadata)`: construct a logger.
- `Logger::LOG(level, message)`: format and buffer/write a log record, returning a boxed error on I/O failures.

The public logger struct contains `fflush`, `curf`, `sflush`, `buff`, `metadata`, `output_stream`, and `fmt` fields. If `fmt` is set, the implementation substitutes `{LOG_CATEGORY}`, `{LOG_LEVEL}`, `{MSSG}`, and `{TIMESTAMP}`. Otherwise it uses a default timestamped record.

Current implementation caveats: window output is unimplemented (`todo!()`), simultaneous size and frequency thresholds are unimplemented, and `flush` is private and empty. Treat this logger as an incomplete utility; avoid configurations or output paths that invoke unimplemented branches in production.

## Tensor utility contracts

`TZoR::Utilities::Utilities` defines generic traits intended to express a tensor-like interface. These are contracts only and do not have a concrete implementation wired to `Tensor<T>` in this repository:

- `Shape`: `shape()`, with default `ndim()` and `numel()`.
- `Storage`: associated `Elem`, plus `len()`, `device()`, `as_ptr()`, and `as_mut_ptr()`.
- `Layout`: `shape()`, `strides()`, `offset()`, `is_contiguous()`.
- `Tensor<T>`: composes `Shape`, `Layout`, `Storage`, arithmetic and the two contracts below; additionally declares `unpack`, `reshape`, `view`, and `On`.
- `MinMathsContract<M, T>`: scalar `Min`, `Max`, `Count`, `Mag`, `Percentile`, `Mean`, `Median`, `Mode`, `SD`, `Var`, `Cov`, and `Pearson_coeff`.
- `VectorOpsContract<M, T>`: `Dot`, `Cross`, `Norm`, `Mag`, `Empty`, `Eye`, `Arange`, and `Random`.
- `Quartile`: `Q1`, `Q2`, `Q3`, and `Q(u8)` variants.

These contract methods use their declared capitalization and should not be confused with the concrete `Tensor<T>` APIs, which use lowercase Rust method names and fallible results.

## Pipelines module

`Utilities::pipelines` is currently an empty public module. It has no public functions or types yet.
````

### `LICENSE`

- 35,020 bytes; 674 lines; SHA-256 `a18f3de1a4b181725789ebc9fc22623384b0d6b10f143312a53bdf2641922552`.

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

TZoR :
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

    TZoR Copyright (C) 2026 Ihit R Acharya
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

- 4,620 bytes; 105 lines; SHA-256 `6096967744a3bcd561f1a412dcd7b331ea9efba0b8d49147ee9d0f3d742f239c`.

````md
# TZoR 

`TZoR` is a Rust tensor library with typed numeric elements, strided views, CPU operations, optional parallel execution and optional CUDA support. The repository also contains a small companion crate named `Utilities`.

This README is the entry point. Detailed API references and examples live in the module guides:

| Guide | Contents |
| --- | --- |
| [Dtypes](docs/dtype.md) | Supported element types and numeric traits |
| [Tensor and tensor operations](docs/tensor-and-ops.md) | Construction, data access, views, indexing, arithmetic, reductions, linear algebra and neural network operations |
| [Storage](docs/storage.md) | CPU/CUDA storage, device transfers and pointers |
| [Layout](docs/layout.md) | Shape, strides, offsets, views, broadcasting and iteration |
| [Autograd](docs/autograd.md) | Computational graphs, gradients, differentiable operations and optimization |
| [Utilities](docs/utilities.md) | Device descriptors, random generator, logging, marker traits and utility contracts |
| [Support modules](docs/support-modules.md) | Errors, display formatting, parallel helpers and the low-level CUDA backend |

## Install
Add it to a Rust project by path:

```toml
[dependencies]
TZoR = { path = "/path/to/TZoR" }
```

For a project inside this repository, a relative path works as well:

```toml
[dependencies]
TZoR = { path = "../TZoR" }
```

The crate is named `TZoR` in Cargo and imported as `TZoR` in Rust. It re-exports modules rather than defining a prelude, so import the APIs you use:

```rust
use TZoR::{autograd::Comp, tensor::Tensor};
```

### Features

The default feature set enables `parallel` and `cuda`.

| Feature | Effect |
| --- | --- |
| `parallel` | Enables Rayon-backed parallel operations |
| `cuda` | Enables CUDA storage and kernels through `cudarc` |

To build without default features, for example for a CPU-only application:

```toml
[dependencies]
TZoR = { path = "/path/to/TZoR", default-features = false }
```

Enable only parallel CPU operations with:

```toml
TZoR = { path = "/path/to/TZoR", default-features = false, features = ["parallel"] }
```

CUDA is an optional feature, but it is enabled by default in this package. CUDA runtime, driver, and compiler availability depend on the system and the selected `cudarc` configuration. Disable default features when CUDA is unavailable. See [Storage](docs/storage.md) for device behavior and transfer examples.

## First example

```rust
use TZoR::tensor::Tensor;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let a = Tensor::<f32>::from_2d(vec![vec![1.0, 2.0], vec![3.0, 4.0]])?;
    let b = Tensor::<f32>::from_2d(vec![vec![1.0, 1.0], vec![1.0, 1.0]])?;
    let sum = a.add(&b)?;

    println!("shape: {:?}", sum.shape());
    println!("values: {:?}", sum.to_vec()?);
    println!("total: {}", sum.sum_all()?);
    Ok(())
}
```

Operations that may fail return `TZoR::error::TensorError` through the crate's `Result`/`TensorResult` aliases. Use `?` to propagate shape, dimension, device, unsupported-operation, and CUDA errors. Some convenience constructors and explicitly unchecked helpers may panic; their behavior is documented in the relevant guide.

## Common workflows

- Create tensors with `Tensor::from_vec`, `from_1d`/`from_2d`/`from_3d`, `scalar`, `zeros`, `ones`, `arange`, or `from_fn`.
- Inspect metadata with `shape`, `strides`, `ndim`, `numel`, `dtype`, `device`, and `is_contiguous`.
- Convert data to host values with `to_vec` or extract one value with `item`.
- Use tensor methods for elementwise operations, shape transformations, indexing, reductions and linear algebra. Full method catalogs are in [Tensor and tensor operations](docs/tensor-and-ops.md).
- For gradients, wrap floating point tensors in `Comp`, build a graph, call `backward`, and read `grad`; see [Autograd](docs/autograd.md).

## Repository map

```text
src/                 Main tensor crate
  dtype.rs           Element and floating-point traits
  tensor.rs          Tensor representation and constructors/views
  storage.rs         Backing storage
  layout.rs          Shape, stride, offset and iteration logic
  ops_elementwise.rs Elementwise operations and activations
  ops_stats.rs       Reductions and statistical operations
  ops_linalg.rs      Linear algebra and neural network kernels
  autograd.rs        Reverse-mode automatic differentiation
Utilities/           Companion utility crate
docs/                 Detailed module guides
```

The guides describe the current public API implemented in this repository. For code-level details, the source modules above are the authoritative reference.
````

### `src/autograd.rs`

- 47,025 bytes; 1,095 lines; SHA-256 `5d6064899f80cf640dacf092c8fe3c32ffdb9883539cf398959c12708ce54182`.

```rust
use std::{cell::Cell, collections::{HashMap, HashSet}, fmt, sync::{Arc, Mutex, RwLock, atomic::{AtomicUsize, Ordering}}};

use Utilities::{Utilities::Quartile, device::Device::Device};

use crate::{dtype::Float, error::{Result, TensorError}, layout::{normalize_dim, normalize_dim_inclusive}, par, tensor::Tensor};

#[cfg(feature = "parallel")]
fn join<A: Send, B: Send>(a: impl FnOnce() -> A + Send, b: impl FnOnce() -> B + Send) -> (A, B) { rayon::join(a, b) }
#[cfg(not(feature = "parallel"))]
fn join<A, B>(a: impl FnOnce() -> A, b: impl FnOnce() -> B) -> (A, B) { (a(), b()) }

static NEXT_ID: AtomicUsize = AtomicUsize::new(0);
thread_local! { static GRAD_ON: Cell<bool> = Cell::new(true); }

struct GradGuard(bool);

impl Drop for GradGuard { 
    fn drop(&mut self) {
        GRAD_ON.with(|g| g.set(self.0)); 
    } 
}

/// Is computational graph building is on in curr thread
pub fn is_grad_enabled() -> bool { GRAD_ON.with(|g| g.get()) }

/// Run fxn without building computational graph
pub fn no_grad<R>(f: impl FnOnce() -> R) -> R {
    let _ = GradGuard(GRAD_ON.with(|g| g.replace(false))); // Drop to trigger change
    f()
}

pub fn with_grad<R>(f: impl FnOnce() -> R) -> R {
    let _guard = GradGuard(GRAD_ON.with(|g| g.replace(true)));
    f()
}


/// Backward pass fxn closure type
/// Takes grad of output and returns grad to parent
/// If no parent no need to autograd them (Doesnt grad on the starting input to the comp graph)
type BackFn<T> = Box<dyn Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync>;


/// Node in computational graph
pub struct Node<T: Float> {
    pub id: usize,
    pub data: RwLock<Tensor<T>>,
    pub grad: Mutex<Option<Tensor<T>>>,
    pub requires_grad: bool,
    pub parents: Vec<Comp<T>>,
    pub back: Option<BackFn<T>>, // BackFn dependency injection
}

/// Convert to shape by summing along the extra dim until we reach tgt shape
pub fn unbroadcast<T: Float>(mut g: Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> {
    if g.shape() == shape { return Ok(g); }
    while g.ndim() > shape.len() { g = g.sum(0, false)?; }
    for (d, &s) in shape.iter().enumerate() { if s == 1 && g.shape()[d] != 1 { g = g.sum(d as isize, true)?; } }
    Ok(g)
}

/// Convert to shape
pub fn expand_to<T: Float>(g: &Tensor<T>, shape: &[usize]) -> Result<Tensor<T>> { g.broadcast_to(shape)?.compact() }


/// Add a dim back
pub fn keep<T: Float>(g: &Tensor<T>, d: usize, keepdim: bool) -> Result<Tensor<T>> {  if keepdim { Ok(g.clone()) } else { g.unsqueeze(d as isize) } }


/// Moves dim to the last 
pub fn rows_to_tensor<T: Float>(data: Vec<T>, shape: &[usize], d: usize) -> Result<Tensor<T>> {
    let nd = shape.len();
    // Get all dims apart from the d
    let mut x: Vec<usize> = shape.iter().enumerate().filter(|(i, _)| *i != d).map(|(_, &s)| s).collect();
    x.push(shape[d]);
    let back: Vec<usize> = (0..nd).map(|i| if i < d { i } else if i == d { nd - 1 } else { i - 1 }).collect();
    Tensor::from_vec(data, &x)?.permute(&back)?.compact()
}

/// Even split of grad update taht use min/max btwn 2 vects 
pub fn split_ratio<T: Float>(a: &Tensor<T>, b: &Tensor<T>, greater: bool) -> Result<Tensor<T>> {
    let h = a.eq_t(b)?.mul_scalar(T::from_f64(0.5))?;
    (if greater { a.gt(b)? } else { a.lt(b)? }).add(&h)
}

/// Ref Counted node handle for a tensor
#[derive(Clone)]
pub struct Comp<T: Float>(Arc<Node<T>>);

impl<T: Float> fmt::Debug for Comp<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "Comp(data={}, requires_grad={}, has_grad={}, leaf={})", self.data(), self.requires_grad(), self.grad().is_some(), self.is_leaf())
    }
}


impl<T: Float> Comp<T> {

    /// Init a new component from tensor for autograd
    pub fn new(data: Tensor<T>, requires_grad: bool) -> Self {
        Comp(Arc::new(Node { id: NEXT_ID.fetch_add(1, Ordering::Relaxed), data: RwLock::new(data), grad: Mutex::new(None), requires_grad, parents: vec![], back: None }))
    }

    /// Init a new leaf node component from tensor for autograd
    pub fn leaf(data: Tensor<T>) -> Self { Self::new(data, true) }

    /// Init a new component from tensor, that wont autograd
    pub fn constant(data: Tensor<T>) -> Self { Self::new(data, false) }
    pub fn non_leaf(data: Tensor<T>) -> Self { Self::new(data, false) }


    /// Make a comp from op,if no grad then const comp
    pub fn from_op(y: Tensor<T>, parents: Vec<Comp<T>>, back: impl Fn(&Tensor<T>) -> Result<Vec<Option<Tensor<T>>>> + Send + Sync + 'static) -> Self {
        if !is_grad_enabled() || !parents.iter().any(|p| p.0.requires_grad) { return Self::constant(y); }
        Comp(Arc::new(Node { id: NEXT_ID.fetch_add(1, Ordering::Relaxed), data: RwLock::new(y), grad: Mutex::new(None), requires_grad: true, parents, back: Some(Box::new(back)) }))
    }

    /// Comp for single parent ops
    pub fn un(&self, y: Tensor<T>, bw: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {
        Self::from_op(y, vec![self.clone()], move |g| Ok(vec![Some(bw(g)?)]))
    }

    /// Comp for two parent ops
    fn bin(&self, other: &Comp<T>, y: Tensor<T>, op_a: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static, op_b: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Self {
        let (a_is_grad, b_is_grad, shape_a, shape_b) = (self.requires_grad(), other.requires_grad(), self.shape(), other.shape());
        Self::from_op(y, vec![self.clone(), other.clone()], move |g| {
            let (a, b) = match (a_is_grad,b_is_grad) {
                (true, true) => {let (a, b) = join(|| {op_a(g)}, || {op_b(g)}); (Some(a?), Some(b?)) }
                (true, false) => (Some(op_a(g)?), None),
                (false, true) => (None, Some(op_b(g)?)),
                _ => (None, None),
            };
            Ok(vec![a.map(|x| unbroadcast(x, &shape_a)).transpose()?, b.map(|x| unbroadcast(x, &shape_b)).transpose()?])
        })
    }

    /// Accumulated grad of comp 
    pub fn grad(&self) -> Option<Tensor<T>> { self.0.grad.lock().unwrap().clone() }

    /// Clear grad 
    pub fn zero_grad(&self) { *self.0.grad.lock().unwrap() = None; }

    // Checks if autograd comp
    pub fn requires_grad(&self) -> bool { self.0.requires_grad }

    // Check if comp is leaf
    pub fn is_leaf(&self) -> bool { self.0.back.is_none() }

    /// Get const comp from self
    pub fn detach(&self) -> Self { Self::constant(self.data()) }

    /// Get shape
    pub fn shape(&self) -> Vec<usize> { self.0.data.read().unwrap().shape().to_vec() }

    /// Get ndim
    pub fn ndim(&self) -> usize { self.0.data.read().unwrap().ndim() }

    /// Get numel
    pub fn numel(&self) -> usize { self.0.data.read().unwrap().numel() }

    /// Get device
    pub fn device(&self) -> Device { self.0.data.read().unwrap().device() }

    /// Get data
    pub fn data(&self) -> Tensor<T> { self.0.data.read().unwrap().clone() }

    // Set data
    pub fn set_data(&self, t: Tensor<T>) -> Result<()> {
        if t.shape() != &self.shape()[..] { return Err(TensorError::ShapeMismatch { op: "set_data", lhs: self.shape(), rhs: t.shape().to_vec() }); }
        *self.0.data.write().unwrap() = t;
        Ok(())
    }

    /// Get item
    pub fn item(&self) -> Result<T> { self.data().item() }

    /// Get vec of data
    pub fn to_vec(&self) -> Result<Vec<T>> { self.data().to_vec() }

    /// y=f(x) autograd if f is similar in both directions i.e y = f(x) and x' = f(y')
    pub fn lin(&self, f: impl Fn(&Tensor<T>) -> Result<Tensor<T>> + Send + Sync + 'static) -> Result<Self> { Ok(self.un(f(&self.data())?, move |g| f(g))) }

    /// Move to device,return the grad back to og device
    pub fn to_device(&self, dev: Device) -> Result<Self> {
        let (x, src) = (self.data(), self.device());
        let y = x.to_device(dev)?;
        Ok(self.un(y, move |g| g.to_device(src)))
    }

    /// SGD: w -= lr * grad
    pub fn sgd(&self, lr: T) -> Result<()> {
        if let Some(g) = self.grad() { self.set_data(self.data().sub(&g.mul_scalar(lr)?)?)?; }
        Ok(())
    }

    /// Topo sort comp graph
    // Used ai to make
    pub fn topo_sort(&self) -> Vec<Comp<T>> {
        let mut ret = Vec::new();
        let mut seen= HashSet::new();
        let mut stack= vec![(self.clone(), 0)];
        seen.insert(self.0.id);
        while let Some((v, i)) = stack.pop() {
            if i < v.0.parents.len() {
                let p = v.0.parents[i].clone();
                stack.push((v,i+1));
                if p.0.requires_grad && seen.insert(p.0.id) { stack.push((p, 0)); }
            } else {
                ret.push(v);     
            }
        }
        ret
    } 

    /// Accumulate grad bhetween slef and another tensor
    pub fn acc_grad(&self, g: Tensor<T>) -> Result<()> {
        let mut s = self.0.grad.lock().unwrap();
        let ret = match s.take() { Some(old) => old.add(&g)?, None => g };
        *s = Some(ret);
        Ok(())
    }

    /// Backprop
    pub fn backward(&self) -> Result<()> {
        if self.numel() != 1 { return Err(TensorError::InvalidShape(format!("backward() needs a single element Comp, got {:?}, use backward_with", self.shape()))); }
        self.backward_with(self.data().ones_like())
    }

    /// Backward pass using a init as b
    pub fn backward_with(&self, b: Tensor<T>) -> Result<()> {
        if !self.0.requires_grad { return Err(TensorError::Custom("Cannot backprop a comp without requires_grad".into())); }
        if b.shape() != self.shape().as_slice() { return Err(TensorError::ShapeMismatch { op: "backward_with", lhs: self.shape(), rhs: b.shape().to_vec() }); }
        let mut grads = HashMap::new();
        grads.insert(self.0.id, b);
        for v in self.topo_sort().into_iter().rev() {
            let Some(g) = grads.remove(&v.0.id) else { continue };
            match &v.0.back {
                None => v.acc_grad(g)?, // If no bakprop fn simply acc_grad
                Some(back) => {
                    let gs = back(&g)?;
                    for (p, pg) in v.0.parents.iter().zip(gs) {
                        // Accumulate the grads into parents
                        let Some(pg) = pg else { continue };
                        if !p.0.requires_grad { continue; }
                        if pg.shape() != &p.shape()[..] { return Err(TensorError::ShapeMismatch { op: "backward_with", lhs: p.shape(), rhs: pg.shape().to_vec() }); }
                        let merged = match grads.remove(&p.0.id) { Some(old) => old.add(&pg)?, None => pg };
                        grads.insert(p.0.id, merged);
                    }
                }
            }
        }
        Ok(())
    }

    /// Custom univariable op with supplied fn and derivative
    pub fn apply(&self, f: impl Fn(T) -> T + Sync + Send, df: impl Fn(T) -> T + Sync + Send + 'static) -> Result<Self> {
        let x = self.data();
        Ok(self.un(x.map(f)?, move |g| g.mul(&x.map(&df)?)))
    }

    /// Make a add comp 
    /// y=a+b
    /// dy/da = 1
    /// dy/db = 1
    pub fn add(&self, o: &Comp<T>) -> Result<Self> {
        Ok(self.bin(o, self.data().add(&o.data())?, |g| Ok(g.clone()), |g| Ok(g.clone()))) 
    }

    /// Make a sub comp 
    /// y=a-b
    /// dy/da = 1
    /// dy/db = -1
    pub fn sub(&self, o: &Comp<T>) -> Result<Self> { 
        Ok(self.bin(o, self.data().sub(&o.data())?, |g| Ok(g.clone()), |g| g.neg())) 
    }

    /// Make a mul comp 
    /// y=a*b
    /// dy/da = b
    /// dy/db = a
    pub fn mul(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        Ok(self.bin(o,  a.mul(&b)?, move |g| g.mul(&b), move |g| g.mul(&a)))
    }
    
    /// Make a div comp 
    /// y=a/b
    /// dy/da = 1/b 
    /// dy/db = -a/b^2
    pub fn div(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.div(&b)?;
        let b2 = b.clone();
        Ok(self.bin(o, y, move |g| g.div(&b), move |g| g.mul(&a)?.div(&b2.square()?)?.neg()))
    }

    /// Element wise max, share the grad equally
    pub fn maximum(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.maximum(&b)?;
        let (a2, b2) = (a.clone(), b.clone());
        Ok(self.bin(o, y, move |g| g.mul(&split_ratio(&a, &b, true)?), move |g| g.mul(&split_ratio(&b2, &a2, true)?)))
    }

    /// Element wise min, share the grad equally
    pub fn minimum(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.minimum(&b)?;
        let (a2, b2) = (a.clone(), b.clone());
        Ok(self.bin(o, y, move |g| g.mul(&split_ratio(&a, &b, false)?), move |g| g.mul(&split_ratio(&b2, &a2, false)?)))
    }

    /// Make a pow comp
    /// y = a ^ b
    /// dy/da = b * a ^ (b-1)
    /// dy/db = a^b * ln(a)
    pub fn pow(&self, e: &Comp<T>) -> Result<Self> {
        let (x, p) = (self.data(), e.data());
        let y = x.pow(&p)?;
        let (x2, y2) = (x.clone(), y.clone());
        Ok(self.bin(e, y, move |g| g.mul(&p)?.mul(&x.pow(&p.sub_scalar(T::one())?)?), move |g| g.mul(&y2)?.mul(&x2.ln()?)))
    }

    /// Make a powf comp(constant expo)
    /// y = a ^ c
    /// dy/da = c * a ^ (c-1)
    pub fn powf(&self, e: T) -> Result<Self> {
        let x = self.data();
        let y = x.powf(e)?;
        Ok(self.un(y, move |g| if e == T::zero() { Ok(g.zeros_like()) } else { g.mul(&x.powf(e - T::one())?.mul_scalar(e)?) }))
    }

    pub fn powi32(&self, n: i32) -> Result<Self> { self.powf(T::from_f64(n as f64)) }
    pub fn powi64(&self, n: i64) -> Result<Self> { self.powf(T::from_f64(n as f64)) }   

    /// cond != 0 ? a : b each backfn is a cond mask 
    pub fn where_cond(cond: &Tensor<T>, a: &Comp<T>, b: &Comp<T>) -> Result<Self> {
        let y = cond.where_cond(&a.data(), &b.data())?;
        let (c1, c2) = (cond.clone(), cond.clone());
        Ok(a.bin(b, y, move |g| c1.where_cond(g, &g.zeros_like()), move |g| c2.where_cond(&g.zeros_like(), g)))
    }

    /// Comparisons are const leaf comp 
    pub fn eq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().eq_t(&o.data())?)) }
    pub fn neq_t(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().neq_t(&o.data())?)) }
    pub fn gt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().gt(&o.data())?)) }
    pub fn lt(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().lt(&o.data())?)) }
    pub fn ge(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().ge(&o.data())?)) }
    pub fn le(&self, o: &Comp<T>) -> Result<Self> { Ok(Self::constant(self.data().le(&o.data())?)) }
    pub fn thresh_eq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_eq_t(&o.data(), thresh)?)) }
    pub fn thresh_neq_t(&self, o: &Comp<T>, thresh: Option<T>) -> Result<Self> { Ok(Self::constant(self.data().thresh_neq_t(&o.data(), thresh)?)) }

    /// Make a scalar add comp
    /// y = a+c
    /// dy/da = 1
    pub fn add_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().add_scalar(v)?, |g| Ok(g.clone()))) }

    /// Make a scalar sub comp
    /// y = a-c
    /// dy/da = 1
    pub fn sub_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().sub_scalar(v)?, |g| Ok(g.clone()))) }

    /// Make a scalar mul comp
    /// y = a*c
    /// dy/da = c
    pub fn mul_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().mul_scalar(v)?, move |g| g.mul_scalar(v))) }
    
    /// Make a scalar div comp
    /// y = a/c
    /// dy/da = 1/c   
    pub fn div_scalar(&self, v: T) -> Result<Self> { Ok(self.un(self.data().div_scalar(v)?, move |g| g.div_scalar(v))) }

    /// Make neg comp
    /// y = -a
    /// dy/da = -1
    pub fn neg(&self) -> Result<Self> { let y = self.data().neg()?; Ok(self.un(y, |g| g.neg())) }

    /// Make abs comp
    /// y = |a|
    /// dy/da = {a < 0 -> -1  ,a > 0 -> 1} 
    pub fn abs(&self) -> Result<Self> {
        let x = self.data();
        Ok(self.un( x.abs()?, move |g| { let z = x.zeros_like(); g.mul(&x.gt(&z)?.sub(&x.lt(&z)?)?) }))
    }

    /// Make square comp
    /// y = a ^ 2
    /// dy/da = 2 * a
    pub fn square(&self) -> Result<Self> {
        let x = self.data();
        Ok(self.un( x.square()?, move |g| g.mul(&x.mul_scalar(T::from_f64(2.0))?)))
    }

    /// Make clamp comp
    /// y = a ^ 2
    /// dy/da = {a < mn && x > mx -> 0 ,else -> 1}
    pub fn clamp(&self, lo: T, hi: T) -> Result<Self> {
        let x = self.data();
        let y = x.clamp(lo, hi)?;
        Ok(self.un(y, move |g| g.mul(&x.ge(&x.fill_like(lo))?.mul(&x.le(&x.fill_like(hi))?)?)))
    }

    /// Make exp comp
    /// y = e ^ a
    /// dy/da = e ^ a
    pub fn exp(&self) -> Result<Self> {
        let y = self.data().exp()?;
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc))) 
    }

    /// Make ln comp
    /// y = ln(a)
    /// dy/da = 1/a
    pub fn ln(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.ln()?; 
        Ok(self.un(y, move |g| g.div(&x))) 
    }

    /// make sqrt comp
    /// y = a ^ 0.5
    /// dy/da = 0.5 / a 
    pub fn sqrt(&self) -> Result<Self> { 
        let y = self.data().sqrt()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.div(&yc.mul_scalar(T::from_f64(2.0))?))) 
    }

    /// make sin comp
    /// y = sin(a)
    /// dy/da = cos(a)
    pub fn sin(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.sin()?; 
        Ok(self.un(y, move |g| g.mul(&x.cos()?))) 
    }

    /// make cos comp
    /// y = cos(a)
    /// dy/da = -sin(a)   
    pub fn cos(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.cos()?; 
        Ok(self.un(y, move |g| g.mul(&x.sin()?)?.neg())) 
    }

    /// make tan comp
    /// y = tanh(a)
    /// dy/da = 1 - tanh^2(a)
    pub fn tanh(&self) -> Result<Self> { 
        let y = self.data().tanh()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc.square()?.neg()?.add_scalar(T::one())?))) 
    }

    /// make recip comp
    /// y = 1/a
    /// dy/da = -1 / a ^ 2
    pub fn recip(&self) -> Result<Self> { 
        let y = self.data().recip()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc.square()?)?.neg())) 
    }

    /// Zero grad
    pub fn floor(&self) -> Result<Self> { let y = self.data().floor()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }
    pub fn ceil(&self) -> Result<Self> { let y = self.data().ceil()?; Ok(self.un(y, |g| Ok(g.zeros_like()))) }

    
    // ======================Activation fxn=============================


    /// make sigmoid comp
    /// y = 1 / (1 + e ^ -a)
    /// dy/da = y * (1 - y)
    pub fn sigmoid(&self) -> Result<Self> { 
        let y = self.data().sigmoid()?; 
        let yc = y.clone(); 
        Ok(self.un(y, move |g| g.mul(&yc.mul(&yc.neg()?.add_scalar(T::one())?)?))) 
    }

    
    /// make relu comp
    /// y = {a > 0 -> a, else -> 0}
    /// dy/da = {a > 0 -> 1,else -> 0}
    pub fn relu(&self) -> Result<Self> {
        let x = self.data();
        let y = x.relu()?;
        Ok(self.un(y, move |g| g.mul(&x.gt(&x.zeros_like())?)))
    }

    /// make leaky relu comp
    /// y = {a > 0 -> a, else -> a * alpha}
    /// dy/da = {a > 0 -> 1,else -> alpha}
    pub fn lrelu(&self, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.lrelu(alpha)?;
        Ok(self.un(y, move |g| g.mul(&x.gt(&x.zeros_like())?.mul_scalar(T::one() - alpha)?.add_scalar(alpha)?)))
    }

    /// make random relu comp
    /// y = {a > 0 -> a, else -> a * alpha}
    /// dy/da = {a > 0 -> 1,else -> alpha}
    pub fn rrelu(&self, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.lrelu(alpha)?;
        Ok(self.un(y, move |g| g.mul(&x.gt(&x.zeros_like())?.mul_scalar(T::one() - alpha)?.add_scalar(alpha)?)))
    }

    /// make prelu comp
    /// y = {x > 0 -> x, else -> alpha * x}
    /// dy/dx = {x > 0 -> 1, else -> alpha}
    /// dy/dalpha = {x > 0 -> 0, else -> x}
    pub fn prelu(&self, alpha: &Comp<T>) -> Result<Self> {
        let x = self.data();
        let x_clone = x.clone();
        let a = alpha.data();
        let (shape_x, shape_a) = (x.shape().to_vec(), a.shape().to_vec());
        let a_broadcasted = a.broadcast_to(&shape_x)?;
        let y = x.where_cond(&x.mul(&a_broadcasted)?, &x)?;
        Ok(self.bin(alpha, y, move |g| {
            g.mul(& x.ones_like().where_cond(&a_broadcasted, &x.zeros_like())?)
        }, move |g| {
            unbroadcast(g.mul(&x_clone.zeros_like().where_cond(&x_clone, &&x_clone.zeros_like())?)?, &shape_a)
        }))
    }

    /// make gelu comp
    // made using ai
    pub fn gelu(&self) -> Result<Self> {
        let x = self.data();
        let y = x.gelu()?;
        Ok(self.un(y, move |g| {
            let (c, a, one, half) = (T::from_f64(0.7978845608028654), T::from_f64(0.044715), T::one(), T::from_f64(0.5));
            let x2 = x.square()?;
            let t = x.add(&x.mul(&x2)?.mul_scalar(a)?)?.mul_scalar(c)?.tanh()?;
            let sech2 = t.square()?.neg()?.add_scalar(one)?;
            let du = x2.mul_scalar(T::from_f64(3.0) * a)?.add_scalar(one)?.mul_scalar(c)?;
            g.mul(&t.add_scalar(one)?.mul_scalar(half)?.add(&x.mul(&sech2)?.mul(&du)?.mul_scalar(half)?)?)
        }))
    }

    /// Make selu comp
    /// y = {a > 0 -> lambda * a, else -> lambda * alpha * (e^a - 1 ) }
    /// dy/da = {a > o -> lambda,else -> lambda * alpha * e^a}
    // Tricky eqn so used ai to build
    pub fn selu(&self, lambda: T, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.selu(lambda, alpha)?;
        Ok(self.un(y, move |g| {
            let m = x.gt(&x.zeros_like())?;
            let neg = m.neg()?.add_scalar(T::one())?.mul(&x.exp()?.mul_scalar(lambda * alpha)?)?;
            g.mul(&m.mul_scalar(lambda)?.add(&neg)?)
        }))
    }

    /// Make heavside comp
    /// y = {a >= 0 -> 1, else -> 1 }
    /// dy/da = {a > o -> lambda,else -> lambda * alpha * e^a}
    pub fn heavside(&self) -> Result<Self>{
        let x = self.data();
        let y = x.heavside()?;
        let x_clone = x.clone();
        Ok(self.un(y, move |g|{ g.mul(&Tensor::zeros(x_clone.shape())) }))
    }


    /// Make elu comp
    /// y = {a > 0 -> a, else ->  alpha * (e^a - 1 ) }
    /// dy/da = {a > 0 -> 1 ,else ->  alpha * e^a}
    pub fn elu(&self, alpha: T) -> Result<Self> {
        let x = self.data();
        let y = x.elu(alpha)?;
        Ok(self.un(y, move |g| {
            let m = x.gt(&x.zeros_like())?;
            let neg = m.neg()?.add_scalar(T::one())?.mul(&x.exp()?.mul_scalar(alpha)?)?;
            g.mul(&m.add(&neg)?)
        }))
    }

    /// make softplus comp
    /// y = ln(1 + e^a)
    /// dy/da = 1 / ( 1 + e^-a) 
    pub fn softplus(&self) -> Result<Self> { 
        let x = self.data(); 
        let y = x.softplus()?; 
        Ok(self.un(y, move |g| g.mul(&x.sigmoid()?))) 
    }

    /// Make hardshrink comp
    /// y = {a < -lambda || a > lambda -> a, else -> 0 }
    /// dy/da = {a < -lambda || a > lambda -> 1, else -> 0 }
    pub fn hardshrink(&self, lambda: T) -> Result<Self> {
        let x = self.data();
        let y = x.hardshrink(lambda)?;
        Ok(self.un(y, move |g| g.mul(&x.abs()?.gt(&x.fill_like(lambda))?)))
    }

    /// Make hardtanh comp
    /// y = {a > mx -> mx,a < mn -> mn,else -> a}
    pub fn hardtanh(&self, min: T, max: T) -> Result<Self> { 
        self.clamp(min, max) // This is autograd clamp
    }

    /// Make hardsigmoid comp
    /// y = {a > mx -> mx,a < mn -> mn,else -> (a + 3) / 6, mx = 1,mn = 0}
    pub fn hardsigmoid(&self) -> Result<Self> { 
        self.add_scalar(T::one().mul(T::from_f64(3.0)))?.div_scalar(T::from_f64(6.0))?.clamp(T::zero(), T::one()) 
    }

    /// Make tanshrink comp
    /// y = a - tanh(a)
    pub fn tanhshrink(&self) -> Result<Self> { 
        self.sub(&self.tanh()?) 
    }

    /// make silu/swish comp
    /// y = a * sigmoid(a)
    pub fn silu(&self) -> Result<Self> { self.mul(&self.sigmoid()?) }
    pub fn swish(&self) -> Result<Self> { self.silu() }

    /// make softsign comp
    /// y = a / (1 + |a|)
    pub fn softsign(&self) -> Result<Self> { 
        self.div(&self.abs()?.add_scalar(T::one())?) 
    }

    /// make mish comp
    /// y = a * tanh(softplus(a))
    pub fn mish(&self) -> Result<Self> { 
        self.mul(&self.softplus()?.tanh()?) 
    }


    // Naive prop impls simply to handle such fxn in comp graph
    // Since these ops will be indirectly a part of the comp graph so we need rules for forawrd andf backward pass
    // i,e x -> reshape -> y then whne going from y -> reshape -> x hence we need comps for such non differntial comps
    // Used ai assistance to quickly add 

    pub fn tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.tril(diagonal)) }
    pub fn triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.triu(diagonal)) }
    pub fn lower_triangle(&self) -> Result<Self> { self.tril(0) }
    pub fn upper_triangle(&self) -> Result<Self> { self.triu(0) }
    pub fn alt_tril(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_tril(diagonal)) }
    pub fn alt_triu(&self, diagonal: isize) -> Result<Self> { self.lin(move |t| t.alt_triu(diagonal)) }
    pub fn alt_lower_triangle(&self) -> Result<Self> { self.alt_tril(0) }
    pub fn alt_upper_triangle(&self) -> Result<Self> { self.alt_triu(0) }

    pub fn reshape(&self, shape: &[isize]) -> Result<Self> {
        let x = self.data();
        let y = x.reshape(shape)?;
        // Same reshape op applied in both directions
        Ok(self.un(y, move |g| g.reshape(&x.shape().iter().map(|&s| s as isize).collect::<Vec<isize>>())))
    }

    pub fn flatten(&self) -> Result<Self> { 
        self.reshape(&[self.numel() as isize]) 
    }

    pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> { 
        Ok(self.un(self.data().transpose(d0, d1)?, move |g| g.transpose(d0, d1))) 
    }

    pub fn t(&self) -> Result<Self> { 
        self.transpose(-2, -1) 
    }

    pub fn permute(&self, dims: &[usize]) -> Result<Self> {
        let y = self.data().permute(dims)?;
        // Revert the permutation
        let mut inv = vec![0usize; dims.len()];
        for (i, &d) in dims.iter().enumerate() { inv[d] = i; }
        Ok(self.un(y, move |g| g.permute(&inv)))
    }

    pub fn unsqueeze(&self, dim: isize) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim_inclusive(dim, x.ndim())?;
        let y = x.unsqueeze(dim)?;
        Ok(self.un(y, move |g| g.squeeze(d as isize)))
    }

    pub fn squeeze(&self, dim: isize) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.squeeze(dim)?;
        Ok(self.un(y, move |g| g.unsqueeze(d as isize)))
    }

    pub fn squeeze_all(&self) -> Result<Self> {
        self.reshape(& self.shape().iter().copied().filter(|&s| s != 1).map(|s| s as isize).collect::<Vec<isize>>())
    }

    pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> {
        let x = self.data();
        Ok(self.un(x.broadcast_to(shape)?, move |g| unbroadcast(g.clone(), &x.shape().to_vec())))
    }
    pub fn expand(&self, shape: &[usize]) -> Result<Self> {  self.broadcast_to(shape) }


    pub fn flip(&self, dim: isize) -> Result<Self> { 
        Ok(self.un(self.data().flip(dim)?, move |g| g.flip(dim))) 
    }

    pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> {
        let x = self.data();
        let y = x.narrow(dim, start, len)?;
        let d = normalize_dim(dim, x.ndim())?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            let mk = |l: usize| { let mut s = sh.clone(); s[d] = l; Tensor::<T>::zeros(&s).on(g.device()) };
            let mut parts: Vec<Tensor<T>> = Vec::new();
            if start > 0 { parts.push(mk(start)?); }
            parts.push(g.clone());
            if sh[d] - start - len > 0 { parts.push(mk(sh[d] - start - len)?); }
            Tensor::cat(& parts.iter().collect::<Vec<&Tensor<T>>>(), d as isize)
        }))
    }

    pub fn select(&self, dim: isize, index: usize) -> Result<Self> { 
        self.narrow(dim, index, 1)?.squeeze(dim) 
    }

    pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        (0..n).step_by(size.max(1)).map(|s| self.narrow(d as isize, s, size.min(n - s))).collect()
    }

    pub fn cat(vars: &[&Comp<T>], dim: isize) -> Result<Self> {
        let ts: Vec<Tensor<T>> = vars.iter().map(|v| v.data()).collect();
        let refs: Vec<&Tensor<T>> = ts.iter().collect();
        let y = Tensor::cat(&refs, dim)?;
        let d = normalize_dim(dim, y.ndim())?;
        let sizes: Vec<usize> = ts.iter().map(|t| t.shape()[d]).collect();
        Ok(Self::from_op(y, vars.iter().map(|v| (*v).clone()).collect(), move |g| {
            let (mut off, mut out) = (0, Vec::with_capacity(sizes.len()));
            for &s in &sizes { out.push(Some(g.narrow(d as isize, off, s)?.compact()?)); off += s; }
            Ok(out)
        }))
    }

    pub fn cat_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{
        let mut vars = vars.to_vec();
        let c = self.clone();
        vars.insert(0, &c);
        Comp::<T>::cat(&vars, dim)
    }

    pub fn stack(vars: &[&Comp<T>], dim: isize) -> Result<Self> {
        let first = *vars.first().ok_or_else(|| TensorError::InvalidShape("No Comps provided to stack".into()))?;
        let d = normalize_dim_inclusive(dim, first.ndim())? as isize;
        let ex: Vec<Comp<T>> = vars.iter().map(|v| v.unsqueeze(d)).collect::<Result<_>>()?;
        let refs: Vec<&Comp<T>> = ex.iter().collect();
        Self::cat(&refs, d)
    }

    pub fn stack_with(&self,vars:&[&Comp<T>],dim:isize) -> Result<Self>{
        let mut vars = vars.to_vec();
        let c = self.clone();
        vars.insert(0, &c);
        Comp::<T>::stack(&vars, dim)
    }

    /// Gather slices along dim in forward, idx accumulate in backward
    pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.index_select(dim, indices)?;
        let (sh, idx) = (x.shape().to_vec(), indices.to_vec());
        Ok(self.un(y, move |g| {
            let (outer, inner, n, k) = (sh[..d].iter().product::<usize>(), sh[d + 1..].iter().product::<usize>(), sh[d], idx.len());
            let gv = g.to_vec()?;
            let mut out = vec![T::zero(); outer * n * inner];
            par::for_each_row(&mut out, n * inner, k * inner, |o, row| {
                for (j, &i) in idx.iter().enumerate() {
                    let src = &gv[(o * k + j) * inner..(o * k + j + 1) * inner];
                    for q in 0..inner { row[i * inner + q] += src[q]; }
                }});
            Tensor::from_vec(out, &sh)?.to_device(g.device())
        }))
    }

    
    pub fn sum(&self, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        Ok(self.un(x.sum(dim, keepdim)?, move |g| expand_to(&keep(g, d, keepdim)?, &x.shape().to_vec())))
    }

    pub fn mean(&self, dim: isize, keepdim: bool) -> Result<Self> {
        self.sum(dim, keepdim)?.div_scalar(T::from_f64( self.shape()[normalize_dim(dim, self.ndim())?] as f64))
    }

    pub fn extreme(&self, dim: isize, keepdim: bool, is_max: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = if is_max { x.max(dim, keepdim)? } else { x.min(dim, keepdim)? };
        let yk = keep(&y, d, keepdim)?;
        Ok(self.un(y, move |g| { let m = x.eq_t(&yk)?; let n = m.sum(d as isize, true)?; m.mul(&keep(g, d, keepdim)?)?.div(&n) }))
    }

    /// Max over dim, ties share the grad equally
    pub fn max(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, true) }

    /// Min over dim, ties share the grad equally
    pub fn min(&self, dim: isize, keepdim: bool) -> Result<Self> { self.extreme(dim, keepdim, false) }

    /// Product over dim
    pub fn prod(&self, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.prod(dim, keepdim)?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            let n = sh[d];
            let xm = x.movedim_last(d)?.host_data()?.into_owned();
            let gv = g.to_vec()?;
            let mut out = vec![T::zero(); xm.len()];
            par::for_each_row(&mut out, n, n, |i, row| {
                let xs = &xm[i * n..(i + 1) * n];
                let mut pre = T::one();
                for j in 0..n { row[j] = pre; pre = pre * xs[j]; }
                let mut suf = T::one();
                for j in (0..n).rev() { row[j] = row[j] * suf * gv[i]; suf = suf * xs[j]; }
            });
            rows_to_tensor(out, &sh, d)?.to_device(g.device())
        }))
    }

    pub fn sum_all(&self) -> Result<Self> { self.flatten()?.sum(0, false) }
    pub fn mean_all(&self) -> Result<Self> { self.flatten()?.mean(0, false) }
    pub fn max_all(&self) -> Result<Self> { self.flatten()?.max(0, false) }
    pub fn min_all(&self) -> Result<Self> { self.flatten()?.min(0, false) }
    pub fn prod_all(&self) -> Result<Self> { self.flatten()?.prod(0, false) }
    pub fn range(&self, dim: isize) -> Result<Self> { self.max(dim, true)?.sub(&self.min(dim, true)?) }
    pub fn range_all(&self) -> Result<Self> { self.max_all()?.sub(&self.min_all()?) }


    pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.percentile(p, dim, keepdim)?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            let n = sh[d];
            let xm = x.movedim_last(d)?.host_data()?.into_owned();
            let gv = g.to_vec()?;
            let mut out = vec![T::zero(); xm.len()];
            let rank = (p / 100.0).clamp(0.0, 1.0) * (n.max(1) - 1) as f64;
            let (lo, hi) = (rank.floor() as usize, rank.ceil() as usize);
            let fr = rank - lo as f64;
            par::for_each_row(&mut out, n, n, |i, row| {
                let xs = &xm[i * n..(i + 1) * n];
                let mut idx: Vec<usize> = (0..n).collect();
                idx.sort_by(|&a, &b| xs[a].partial_cmp(&xs[b]).unwrap_or(std::cmp::Ordering::Equal));
                row[idx[lo]] += gv[i] * T::from_f64(1.0 - fr);
                row[idx[hi]] += gv[i] * T::from_f64(fr);
            });
            rows_to_tensor(out, &sh, d)?.to_device(g.device())
        }))
    }

    pub fn p99(&self) -> Result<Self> { self.percentile(99.0, 0, true) }
    pub fn p95(&self) -> Result<Self> { self.percentile(99.0, 0, true) }
    pub fn p90(&self) -> Result<Self> { self.percentile(99.0, 0, true) }

    pub fn p99_all(&self) -> Result<Self> { self.flatten()?.percentile(99.0, 0, false) }
    pub fn p95_all(&self) -> Result<Self> { self.flatten()?.percentile(95.0, 0, false) }
    pub fn p90_all(&self) -> Result<Self> { self.flatten()?.percentile(90.0, 0, false) }


    pub fn median(&self, dim: isize, keepdim: bool) -> Result<Self> { self.percentile(50.0, dim, keepdim) }

    pub fn percentile_all(&self, p: f64) -> Result<Self> { self.flatten()?.percentile(p, 0, false) }

    pub fn median_all(&self) -> Result<Self> { self.percentile_all(50.0) }

    pub fn quartile(&self, dim: isize, qtile: Quartile) -> Result<Self> {
        let pct = match qtile { Quartile::Q1 => 25, Quartile::Q2 => 50, Quartile::Q3 => 75, Quartile::Q(x) => x.clamp(0, 100) } as f64;
        self.percentile(pct, dim, true)
    }

    pub fn quartile_all(&self, qtile: Quartile) -> Result<Self> { self.flatten()?.quartile(0, qtile)?.reshape(&[]) }

    pub fn iqr(&self, dim: isize) -> Result<Self> { self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?) }

    pub fn iqr_all(&self) -> Result<Self> { self.quartile_all(Quartile::Q3)?.sub(&self.quartile_all(Quartile::Q1)?) }

    pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> {
        let n = self.shape()[normalize_dim(dim, self.ndim())?];
        let denom = if is_sample { n.saturating_sub(1) } else { n }.max(1);
        self.sub(&self.mean(dim, true)?)?.square()?.sum(dim, keepdim)?.div_scalar(T::from_f64(denom as f64))
    }

    pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> Result<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }

    pub fn var_all(&self, is_sample: bool) -> Result<Self> { self.flatten()?.var(0, false, is_sample) }

    pub fn std_all(&self, is_sample: bool) -> Result<Self> { self.var_all(is_sample)?.sqrt() }

    pub fn coeff_of_var(&self, dim: isize, is_sample: bool) -> Result<Self> { self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }

    pub fn coeff_of_var_all(&self, is_sample: bool) -> Result<Self> { self.std_all(is_sample)?.div(&self.mean_all()?)?.mul_scalar(T::from_f64(100.0)) }

    pub fn mag(&self) -> Result<Self> { self.square()?.sum_all()?.sqrt() }

    pub fn cov(&self, other: &Self) -> Result<Self> {
        if self.numel() != other.numel() { return Err(TensorError::ShapeMismatch { op: "cov", lhs: self.shape(), rhs: other.shape() }); }
        let (a, b) = (self.flatten()?, other.flatten()?);
        let prod = a.sub(&a.mean_all()?)?.mul(&b.sub(&b.mean_all()?)?)?;
        prod.sum_all()?.div_scalar(T::from_f64((a.numel().max(2) - 1) as f64))
    }

    pub fn pearson(&self, other: &Self) -> Result<Self> { self.cov(other)?.div(&self.std_all(true)?.mul(&other.std_all(true)?)?) }

    pub fn corr(&self, other: &Self) -> Result<Self> { self.pearson(other) }

    pub fn cov_matrix(&self) -> Result<Self> {
        if self.ndim() != 2 { return Err(TensorError::InvalidShape("Covariance matrix works for only 2D tensors ".into())); }
        let n = self.shape()[0];
        let c = self.sub(&self.mean(0, true)?)?;
        c.t()?.matmul(&c)?.div_scalar(T::from_f64((n.max(2) - 1) as f64))
    }

    pub fn corrcoef(&self) -> Result<Self> {
        let c = self.cov_matrix()?;
        let d = c.diag()?.sqrt()?;
        c.div(&d.unsqueeze(1)?.mul(&d.unsqueeze(0)?)?)
    }

    pub fn corr_mat(&self) -> Result<Self> { self.corrcoef() }

    pub fn skewness(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(3)?.mean_all() }

    pub fn kurtosis(&self) -> Result<Self> { self.sub(&self.mean_all()?)?.div(&self.std_all(true)?)?.powi32(4)?.mean_all() }

    pub fn skewness_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }

    pub fn kurtosis_all(&self, is_sample: bool, dim: isize) -> Result<Self> { self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }

    pub fn matmul_nd(&self, o: &Comp<T>) -> Result<Self> {
        let (a, b) = (self.data(), o.data());
        let y = a.matmul(&b)?;
        Ok(self.bin(o, y, move |g| g.matmul(&b.t()?), move |g| a.t()?.matmul(g)))
    }

    pub fn matmul(&self, o: &Comp<T>) -> Result<Self> {
        let (sa, sb) = (self.ndim() == 1, o.ndim() == 1);
        let a = if sa { self.unsqueeze(0)? } else { self.clone() };
        let b = if sb { o.unsqueeze(1)? } else { o.clone() };
        let r = a.matmul_nd(&b)?;
        if sa && sb { r.reshape(&[]) } else if sa { r.squeeze(-2) } else if sb { r.squeeze(-1) } else { Ok(r) }
    }

    pub fn dot(&self, o: &Comp<T>) -> Result<Self> {
        if self.shape().last() != o.shape().last() || self.ndim() == 0 { return Err(TensorError::ShapeMismatch { op: "Dot", lhs: self.shape(), rhs: o.shape() }); }
        self.mul(o)?.sum(-1, false)
    }

    pub fn cross(&self, o: &Comp<T>) -> Result<Self> {
        if self.shape().last() != Some(&3) || o.shape().last() != Some(&3) { return Err(TensorError::ShapeMismatch { op: "Cross", lhs: self.shape(), rhs: o.shape() }); }
        let (a0, a1, a2) = (self.select(-1, 0)?, self.select(-1, 1)?, self.select(-1, 2)?);
        let (b0, b1, b2) = (o.select(-1, 0)?, o.select(-1, 1)?, o.select(-1, 2)?);
        let c0 = a1.mul(&b2)?.sub(&a2.mul(&b1)?)?;
        let c1 = a2.mul(&b0)?.sub(&a0.mul(&b2)?)?;
        let c2 = a0.mul(&b1)?.sub(&a1.mul(&b0)?)?;
        Self::stack(&[&c0, &c1, &c2], -1)
    }

    pub fn outer(&self, o: &Comp<T>) -> Result<Self> {
        if self.ndim() != 1 || o.ndim() != 1 { return Err(TensorError::InvalidShape("Outer expects 1D tensors".into())); }
        self.unsqueeze(1)?.mul(&o.unsqueeze(0)?)
    }

    pub fn diag(&self) -> Result<Self> {
        let x = self.data();
        let y = x.diag()?;
        let sh = x.shape().to_vec();
        Ok(self.un(y, move |g| {
            if sh.len() == 1 { g.diag() } else { let gv = g.to_vec()?; Tensor::from_fn(&sh, |ix| if ix[0] == ix[1] { gv[ix[0]] } else { T::zero() }).to_device(g.device()) }
        }))
    }
    
    pub fn trace(&self) -> Result<Self> {
        if self.ndim() != 2 { return Err(TensorError::InvalidShape("Trace expects a 2D tensor".into())); }
        self.diag()?.sum(0, false)
    }
    
    pub fn inv(&self) -> Result<Self> {
        let y = self.data().inv()?;
        let yc = y.clone();
        Ok(self.un(y, move |g| { let yt = yc.t()?; yt.matmul(g)?.matmul(&yt)?.neg() }))
    }
    
    pub fn det(&self) -> Result<Self> {
        let x = self.data();
        let d = x.det()?;
        let y = Tensor::scalar(d).on(x.device())?;
        Ok(self.un(y, move |g| x.inv()?.t()?.mul_scalar(d)?.mul(g)))
    }
    
    pub fn solve(&self, b: &Comp<T>) -> Result<Self> {
        let (a, bt) = (self.data(), b.data());
        let x = a.solve(&bt)?;
        let xc = x.clone();
        let (a2, vec_rhs) = (a.clone(), bt.ndim() == 1);
        Ok(self.bin(b, x, move |g| {
            let gb = a.t()?.solve(g)?;
            let (gb2, x2) = if vec_rhs { (gb.unsqueeze(1)?, xc.unsqueeze(1)?) } else { (gb, xc.clone()) };
            gb2.matmul(&x2.t()?)?.neg()
        }, move |g| a2.t()?.solve(g)))
    }


    pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> Result<Self> {
        if p.abs() <= 0.01 { return Err(TensorError::Custom(format!("Norm of {} is too close to zero and wil lead to unstable exponentiation", p))); }
        let a = self.abs()?;
        if p.is_infinite() { a.max(dim, keepdim) }
        else if p == 1.0 { a.sum(dim, keepdim) }
        else if p == 2.0 { self.square()?.sum(dim, keepdim)?.sqrt() }
        else { a.powf(T::from_f64(p))?.sum(dim, keepdim)?.powf(T::from_f64(1.0 / p)) }
    }

    pub fn normalize(&self, dim: isize) -> Result<Self> { let n = self.norm(2.0, dim, true)?.add_scalar(T::from_f64(1e-12))?; self.div(&n) }

    pub fn cosine_similarity(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.normalize(dim)?.mul(&o.normalize(dim)?)?.sum(dim, false) }

    pub fn pdim_dist(&self, o: &Comp<T>, p: f64, dim: isize, keepdim: bool) -> Result<Self> { self.sub(o)?.norm(p, dim, keepdim) }

    pub fn manhatten(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(1.0, dim, true) }

    pub fn euclidean(&self, o: &Comp<T>, dim: isize) -> Result<Self> { self.sub(o)?.norm(2.0, dim, true) }

    pub fn softmax(&self, dim: isize) -> Result<Self> {
        let y = self.data().softmax(dim)?;
        let yc = y.clone();
        Ok(self.un(y, move |g| { let s = g.mul(&yc)?.sum(dim, true)?; yc.mul(&g.sub(&s)?) }))
    }

    pub fn logsumexp(&self, dim: isize, keepdim: bool) -> Result<Self> {
        let x = self.data();
        let d = normalize_dim(dim, x.ndim())?;
        let y = x.logsumexp(dim, keepdim)?;
        Ok(self.un(y, move |g| keep(g, d, keepdim)?.mul(&x.softmax(dim)?)))
    }
    
    pub fn log_softmax(&self, dim: isize) -> Result<Self> { self.sub(&self.logsumexp(dim, true)?) }
    
    pub fn layer_norm(&self, eps: T) -> Result<Self> {
        let x = self.data();
        let y = x.layer_norm(eps)?;
        let yc = y.clone();
        Ok(self.un(y, move |g| {
            let sigma = x.var(-1, true, false)?.add_scalar(eps)?.sqrt()?;
            let (mg, mgy) = (g.mean(-1, true)?, g.mul(&yc)?.mean(-1, true)?);
            g.sub(&mg)?.sub(&yc.mul(&mgy)?)?.div(&sigma)
        }))
    }

}
// So no need to explicilty do a.add(b) instead we can do a + b

impl<T: Float> std::ops::Neg for &Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(self).expect("Comp neg failed") } }
impl<T: Float> std::ops::Neg for Comp<T> { type Output = Comp<T>; fn neg(self) -> Comp<T> { Comp::neg(&self).expect("Comp neg failed") } }

macro_rules! impl_bin_ops_comp {
    ($tr:ident, $m:ident) => {
        impl<T: Float> std::ops::$tr<&Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
        impl<T: Float> std::ops::$tr<Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(&self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
        impl<T: Float> std::ops::$tr<&Comp<T>> for Comp<T> { type Output = Comp<T>; fn $m(self, rhs: &Comp<T>) -> Comp<T> { Comp::$m(&self, rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
        impl<T: Float> std::ops::$tr<Comp<T>> for &Comp<T> { type Output = Comp<T>; fn $m(self, rhs: Comp<T>) -> Comp<T> { Comp::$m(self, &rhs).expect(concat!("Comp ", stringify!($m), " failed")) } }
    };
}
impl_bin_ops_comp!(Add, add);
impl_bin_ops_comp!(Sub, sub);
impl_bin_ops_comp!(Mul, mul);
impl_bin_ops_comp!(Div, div);

macro_rules! impl_scalar_ops_comp {
    ($t:ty) => {
        impl std::ops::Add<$t> for &Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }
        impl std::ops::Sub<$t> for &Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }
        impl std::ops::Mul<$t> for &Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }
        impl std::ops::Div<$t> for &Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }
        impl std::ops::Add<$t> for Comp<$t> { type Output = Comp<$t>; fn add(self, v: $t) -> Comp<$t> { self.add_scalar(v).unwrap() } }
        impl std::ops::Sub<$t> for Comp<$t> { type Output = Comp<$t>; fn sub(self, v: $t) -> Comp<$t> { self.sub_scalar(v).unwrap() } }
        impl std::ops::Mul<$t> for Comp<$t> { type Output = Comp<$t>; fn mul(self, v: $t) -> Comp<$t> { self.mul_scalar(v).unwrap() } }
        impl std::ops::Div<$t> for Comp<$t> { type Output = Comp<$t>; fn div(self, v: $t) -> Comp<$t> { self.div_scalar(v).unwrap() } }
    };
}

impl_scalar_ops_comp!(f32);
impl_scalar_ops_comp!(f64);
```

### `src/cuda/kernels.rs`

- 16,541 bytes; 458 lines; SHA-256 `2824f577e748552b3a78f42ebc047f2038e2fe79adcba0bbb9fb41d75557eba4`.

```rust
//! CUDA C source, compiled at runtime with NVRTC once per (device, dtype).

const SRC: &str = r#"
typedef {T} T;

// Apply a element Op -> Sum = 0, Max = 1, Min = 0
__device__ __forceinline__ T comb(T a, T b, int op) { return op == 0 ? a + b : (op == 1 ? (a > b ? a : b) : (a < b ? a : b)); }

// Strided multi-thread iter into a dense matrix 
extern "C" __global__ void strided_copy(T* out, const T* inp, size_t n, size_t ndim,const long long* shape, const long long* strides, size_t offset) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t rem = i;
    long long off = (long long)offset;
    // Iterate from last dim to first dim
    for (int d = (int)ndim - 1; d >= 0; --d) {
        size_t s = (size_t)shape[d]; // Dim len
        off += (long long)(rem % s) * strides[d];
        rem /= s;
    }
    out[i] = inp[off];
}

// Parallel Clamping(Used for clipping and exploding gradients)
extern "C" __global__ void clamp_k(T* out, const T* a, size_t n, T lo, T hi) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i];
    out[i] = x < lo ? lo : (x > hi ? hi : x);
}

// Parallel where_cond
extern "C" __global__ void where_k(T* out, const T* cond, const T* a, const T* b, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = cond[i] != (T)0 ? a[i] : b[i];
}

//  opcode=>
//  0  => negation
//  1  => abs
//  2  => exp
//  3  => log
//  4  => sqrt 
//  5  => sin 
//  6  => cos
//  7  => tanh 
//  8  => sigmoid 
//  9  => relu
//  10 => inv 
//  11 => square 
//  12 => gelu 
//  13 => floor 
//  other => ceil 
extern "C" __global__ void unary_k(T* out, const T* a, size_t n, int op) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i];
    switch (op) {
        case 0:  out[i] = -x; break;
        case 1:  out[i] = fabs{S}(x); break;
        case 2:  out[i] = exp{S}(x); break;
        case 3:  out[i] = log{S}(x); break;
        case 4:  out[i] = sqrt{S}(x); break;
        case 5:  out[i] = sin{S}(x); break;
        case 6:  out[i] = cos{S}(x); break;
        case 7:  out[i] = tanh{S}(x); break;
        case 8:  out[i] = (T)1 / ((T)1 + exp{S}(-x)); break;
        case 9:  out[i] = x > (T)0 ? x : (T)0; break;
        case 10: out[i] = (T)1 / x; break;
        case 11: out[i] = x * x; break;
        case 12: out[i] = (T)0.5 * x * ((T)1 + tanh{S}((T)0.7978845608028654 * (x + (T)0.044715 * x * x * x))); break;
        case 13: out[i] = floor{S}(x); break;
        default: out[i] = ceil{S}(x); break;
    }
}

//  opcode=>
//  0  => add 
//  1  => sub
//  2  => mul 
//  3  => div 
//  4  => max 
//  5  => min 
//  6  => eq
//  7  => neq 
//  8  => gt 
//  9  => lt 
//  10 => ge 
//  11 => le 
//  other => pow 
extern "C" __global__ void binary_k(T* out, const T* a, const T* b, size_t n, int op) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i], y = b[i], r;
    switch (op) {
        case 0:  r = x + y; break;
        case 1:  r = x - y; break;
        case 2:  r = x * y; break;
        case 3:  r = x / y; break;
        case 4:  r = x > y ? x : y; break;
        case 5:  r = x < y ? x : y; break;
        case 6:  r = x == y ? (T)1 : (T)0; break;
        case 7:  r = x != y ? (T)1 : (T)0; break;
        case 8:  r = x > y ? (T)1 : (T)0; break;
        case 9:  r = x < y ? (T)1 : (T)0; break;
        case 10:  r = x >= y ? (T)1 : (T)0; break;
        case 11: r = x <= y ? (T)1 : (T)0; break;
        default: r = pow{S}(x, y); break;
    }
    out[i] = r;
}

// Batched [m,k] x [k,n] with 16x16 shared-memory tiles. blockIdx.z = batch index.
// Matrix_mul
#define TILE 16
extern "C" __global__ void matmul_k(T* out, const T* a, const T* b, size_t m, size_t k, size_t n) {
    size_t bz = blockIdx.z;
    const T* A = a + bz * m * k;
    const T* B = b + bz * k * n;
    T* C = out + bz * m * n;
    __shared__ T As[TILE][TILE];
    __shared__ T Bs[TILE][TILE];
    size_t row = blockIdx.y * TILE + threadIdx.y;
    size_t col = blockIdx.x * TILE + threadIdx.x;
    T acc = (T)0;
    for (size_t t = 0; t < (k + TILE - 1) / TILE; ++t) {
        size_t ac = t * TILE + threadIdx.x;
        size_t br = t * TILE + threadIdx.y;
        As[threadIdx.y][threadIdx.x] = (row < m && ac < k) ? A[row * k + ac] : (T)0;
        Bs[threadIdx.y][threadIdx.x] = (br < k && col < n) ? B[br * n + col] : (T)0;
        // Ensure batch buffer filled 
        __syncthreads();
        // Aggrgating multip between elem of the row of buffa and col of buffb
        for (int i = 0; i < TILE; ++i) acc += As[threadIdx.y][i] * Bs[i][threadIdx.x];
        __syncthreads();
    }
    if (row < m && col < n) C[row * n + col] = acc;
}

// One block per row; reduces `cols` contiguous elements (sum / max / min).
// Suggested by AI
extern "C" __global__ void reduce_k(T* out, const T* a, size_t cols, int op, T init) {
    extern __shared__ __align__(8) unsigned char smem_raw[];
    T* sh = (T*)smem_raw;
    const T* p = a + (size_t)blockIdx.x * cols;
    T v = init;
    for (size_t j = threadIdx.x; j < cols; j += blockDim.x) v = comb(v, p[j], op);
    sh[threadIdx.x] = v;
    __syncthreads();
    for (unsigned s = blockDim.x / 2; s > 0; s >>= 1) {
        if (threadIdx.x < s) sh[threadIdx.x] = comb(sh[threadIdx.x], sh[threadIdx.x + s], op);
        __syncthreads();
    }
    if (threadIdx.x == 0) out[blockIdx.x] = sh[0];
}

// Parallel ScalarOp
extern "C" __global__ void scalar_k(T* out, const T* a, size_t n, T scalar, int op) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    T x = a[i];
    switch (op) {
        case 0:  out[i] = x + scalar; break;
        case 1:  out[i] = x - scalar; break;
        case 2:  out[i] = x * scalar; break;
        case 3:  out[i] = x / scalar; break;
        default: out[i] = pow{S}(x, scalar); break;
    }
}

// Parallel Fill
extern "C" __global__ void fill_k(T* out, size_t n, T value) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = value;
}

// Parallel Scatter
extern "C" __global__ void scatter_k(T* out, const T* values, const size_t* indices, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[indices[i]] = values[i];
}

// Parallel Gather
extern "C" __global__ void gather_k(T* out, const T* inp, const size_t* indices, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = inp[indices[i]];
}

// Gather selected slices along one dimension from a dense logical input.
extern "C" __global__ void index_select_k(T* out, const T* inp, const size_t* indices,size_t n, size_t dim_size, size_t index_count,size_t inner) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t width = index_count * inner;
    size_t outer_i = i / width;
    size_t in_block_i = i % width;
    size_t selected_i = in_block_i / inner;
    size_t inner_i = in_block_i % inner;
    size_t src_i = outer_i * dim_size * inner + indices[selected_i] * inner + inner_i;
    out[i] = inp[src_i];
}

// Gather with one potentially different index for each output slice position.
extern "C" __global__ void gather_axis_k(T* out, const T* inp, const size_t* indices,size_t n, size_t dim_size, size_t index_dim,size_t inner) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t width = index_dim * inner;
    size_t outer_i = i / width;
    size_t in_block_i = i % width;
    size_t inner_i = in_block_i % inner;
    size_t src_i = outer_i * dim_size * inner + indices[i] * inner + inner_i;
    out[i] = inp[src_i];
}

__device__ __forceinline__ bool sort_less(T a, T b) {
    bool an = isnan(a), bn = isnan(b);
    if (an) return false;
    if (bn) return true;
    return a < b;
}

__device__ __forceinline__ bool sort_greater(T a, T b) {
    bool an = isnan(a), bn = isnan(b);
    if (an) return true;
    if (bn) return false;
    return a > b;
}


// One parallel merge pass over sorted runs of `run` elements. NaNs sort last.
extern "C" __global__ void merge_sort_pass_k(T* out, const T* inp, size_t n, size_t run) {
    size_t pos = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (pos >= n) return;
    size_t group = run * 2;
    size_t base = (pos / group) * group;
    size_t len_a = n - base < run ? n - base : run;
    size_t remain = n - base - len_a;
    size_t len_b = remain < run ? remain : run;
    size_t k = pos - base;
    size_t low = k > len_b ? k - len_b : 0;
    size_t high = k < len_a ? k : len_a;
    size_t take_a = 0;
    while (low <= high) {
        size_t i = low + (high - low) / 2;
        size_t j = k - i;
        if (i > 0 && j < len_b && sort_less(inp[base + len_a + j], inp[base + i - 1])) {
            high = i - 1;
        } else if (j > 0 && i < len_a && !sort_less(inp[base + len_a + j - 1], inp[base + i])) {
            low = i + 1;
        } else {
            take_a = i;
            break;
        }
    }
    size_t take_b = k - take_a;
    if (take_a < len_a && (take_b >= len_b || !sort_less(inp[base + len_a + take_b], inp[base + take_a])))
        out[pos] = inp[base + take_a];
    else
        out[pos] = inp[base + len_a + take_b];
}

extern "C" __global__ void merge_sort_pass_compare_k(T* out, const T* inp, size_t n, size_t run, int cmp_op) {
    size_t pos = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (pos >= n) return;
    size_t group = run * 2;
    size_t base = (pos / group) * group;
    size_t len_a = n - base < run ? n - base : run;
    size_t remain = n - base - len_a;
    size_t len_b = remain < run ? remain : run;
    size_t k = pos - base;
    size_t low = k > len_b ? k - len_b : 0;
    size_t high = k < len_a ? k : len_a;
    size_t take_a = 0;
    while (low <= high) {
        size_t i = low + (high - low) / 2;
        size_t j = k - i;
        bool should_swap = false;
        if (cmp_op == 0) {
            // Ascending
            should_swap = i > 0 && j < len_b && sort_less(inp[base + len_a + j], inp[base + i - 1]);
        } else {
            // Descending
            should_swap = i > 0 && j < len_b && sort_greater(inp[base + len_a + j], inp[base + i - 1]);
        }
        if (should_swap) {
            high = i - 1;
        } else {
            bool should_inc = false;
            if (cmp_op == 0) {
                should_inc = j > 0 && i < len_a && !sort_less(inp[base + len_a + j - 1], inp[base + i]);
            } else {
                should_inc = j > 0 && i < len_a && !sort_greater(inp[base + len_a + j - 1], inp[base + i]);
            }
            if (should_inc) {
                low = i + 1;
            } else {
                take_a = i;
                break;
            }
        }
    }
    size_t take_b = k - take_a;
    bool should_take_a = false;
    if (cmp_op == 0) {
        should_take_a = take_a < len_a && (take_b >= len_b || !sort_less(inp[base + len_a + take_b], inp[base + take_a]));
    } else {
        should_take_a = take_a < len_a && (take_b >= len_b || !sort_greater(inp[base + len_a + take_b], inp[base + take_a]));
    }
    if (should_take_a)
        out[pos] = inp[base + take_a];
    else
        out[pos] = inp[base + len_a + take_b];
}

extern "C" __global__ void merge_sort_desc_pass_k(T* out, const T* inp, size_t n, size_t run) {
    size_t pos = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (pos >= n) return;
    size_t group = run * 2;
    size_t base = (pos / group) * group;
    size_t len_a = n - base < run ? n - base : run;
    size_t remain = n - base - len_a;
    size_t len_b = remain < run ? remain : run;
    size_t k = pos - base;
    size_t low = k > len_b ? k - len_b : 0;
    size_t high = k < len_a ? k : len_a;
    size_t take_a = 0;
    while (low <= high) {
        size_t i = low + (high - low) / 2;
        size_t j = k - i;
        if (i > 0 && j < len_b && sort_greater(inp[base + len_a + j], inp[base + i - 1])) {
            high = i - 1;
        } else if (j > 0 && i < len_a && !sort_greater(inp[base + len_a + j - 1], inp[base + i])) {
            low = i + 1;
        } else {
            take_a = i;
            break;
        }
    }
    size_t take_b = k - take_a;
    if (take_a < len_a && (take_b >= len_b || !sort_greater(inp[base + len_a + take_b], inp[base + take_a])))
        out[pos] = inp[base + take_a];
    else
        out[pos] = inp[base + len_a + take_b];
}

// Parallel Arange 
extern "C" __global__ void arange_k(T* out, size_t n, T start, T step) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    out[i] = start + ((T)i * step);
}

// Parallel Transpose 
extern "C" __global__ void transpose_2d_k(T* out, const T* inp, size_t m, size_t n) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x,j = blockIdx.y * (size_t)blockDim.y + threadIdx.y;
    if (i >= m || j >= n) return;
    out[j * m + i] = inp[i * n + j];
}

// Parallel Concat
extern "C" __global__ void concat_k(T* out, const T* const* inputs, const size_t* offsets, const size_t* sizes, size_t num_inputs, size_t total_elems) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x, input_idx = 0;
    if (i >= total_elems) return;
    while (i >= offsets[input_idx + 1] && input_idx < num_inputs - 1) input_idx++;
    size_t local_idx = i - offsets[input_idx];
    out[i] = inputs[input_idx][local_idx];
}

// Parallel Softmax
extern "C" __global__ void softmax_k(T* out, const T* inp, size_t rows, size_t cols) {
    size_t row = blockIdx.y * (size_t)blockDim.y + threadIdx.y;
    size_t col = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (row >= rows || col >= cols) return;
    
    extern __shared__ __align__(8) unsigned char smem_raw[];
    extern __shared__ __align__(8) unsigned char smem_raw2[];
    T* smax = (T*)smem_raw;
    T* ssum = (T*)smem_raw2;
    
    if (threadIdx.x == 0) {
        T max_val = inp[row * cols];
        for (size_t i = 1; i < cols; i++) {
            if (inp[row * cols + i] > max_val) max_val = inp[row * cols + i];
        }
        smax[0] = max_val;
    }
    __syncthreads();
    
    T exp_val = exp{S}(inp[row * cols + col] - smax[0]);
    if (threadIdx.x == 0) ssum[0] = (T)0;
    __syncthreads();
    
    atomicAdd(&ssum[0], exp_val);
    __syncthreads();
    
    out[row * cols + col] = exp_val / ssum[0];
}

// Parallel masked select: select elements where mask is non-zero
extern "C" __global__ void masked_select_k(T* out, const T* inp, const T* mask, size_t n, size_t* count) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    if (mask[i] != (T)0) {
        size_t idx = atomicAdd(count, 1);
        out[idx] = inp[i];
    }
}

// Parallel scatter: write src values at indices
extern "C" __global__ void scatter_k(T* out, const T* src, const size_t* indices, size_t n, size_t dim_size, size_t inner) {
    size_t i = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (i >= n) return;
    size_t outer_i = i / (dim_size * inner);
    size_t in_block_i = i % (dim_size * inner);
    size_t selected_i = in_block_i / inner;
    size_t inner_i = in_block_i % inner;
    size_t idx = indices[i];
    if (idx < dim_size) {
        size_t out_i = outer_i * dim_size * inner + idx * inner + inner_i;
        out[out_i] = src[i];
    }
}

// Parallel Z normalisation (x - mean) / std_dev
extern "C" __global__ void layer_norm_k(T* out, const T* inp, size_t rows, size_t cols, T eps) {
    size_t row = blockIdx.y * (size_t)blockDim.y + threadIdx.y;
    size_t col = blockIdx.x * (size_t)blockDim.x + threadIdx.x;
    if (row >= rows || col >= cols) return;
    
    extern __shared__ __align__(8) unsigned char smem_raw[];
    T* smean = (T*)smem_raw;
    T* svar = (T*)(smem_raw + sizeof(T));
    
    if (threadIdx.x == 0) {
        T sum = (T)0,var = (T)0;
        for (size_t i = 0; i< cols;i++) sum += inp[row * cols + i];
        smean[0] = sum / (T)cols;

        for (size_t i = 0; i < cols;++i ) {
            T x = inp[row * cols + i] - smean[0];
            var += x*x;
        }
        svar[0] = var /(T)cols;
    }
    __syncthreads();
    
    out[row * cols + col] = (inp[row * cols + col] - smean[0]) / sqrt{S}(svar[0] + eps);
}

"#;

pub fn source(ctype: &str) -> String {
    let suffix = if ctype == "float" { "f" } else { "" };
    SRC.replace("{T}", ctype).replace("{S}", suffix)
}
```

### `src/cuda/mod.rs`

- 20,734 bytes; 531 lines; SHA-256 `0a59832a1115014996a1e077637e6e7777655560da2225c1bb8aab1b86fc0d5b`.

```rust
// CUDA backend using cudarc, kernels are compiled at runtime with NVRTC.
// Mostly generated by AI

mod kernels;
use Utilities::device::Device::Device;
use crate::dtype::{Element, Float};
use crate::error::{Result, TensorError};
use crate::layout::Layout;
use crate::ops_elementwise::{BinaryOp, UnaryOp};
use crate::ops_stats::ReduceOp;
use crate::storage::Storage;
use crate::tensor::Tensor;
use cudarc::driver::{CudaContext, CudaFunction, CudaModule, CudaSlice, CudaStream, LaunchConfig, PushKernelArg};
use cudarc::nvrtc::compile_ptx;
use std::cmp::Ordering;
use std::collections::HashMap;
use std::fmt;
use std::sync::{Arc, Mutex, OnceLock};

pub fn cu<E: fmt::Display>(e: E) -> TensorError {
    TensorError::Cuda(e.to_string())
}

/// Each GPU with its kernel module
pub struct Gpu {
    pub ctx: Arc<CudaContext>,
    pub stream: Arc<CudaStream>,
    modules: Mutex<HashMap<String, Arc<CudaModule>>>,
}

/// Returns the Gpu if exist else adds to map and returns
fn device(ordinal: usize) -> Result<Arc<Gpu>> {
    static DEVICES: OnceLock<Mutex<HashMap<usize, Arc<Gpu>>>> = OnceLock::new();
    let mut g = DEVICES.get_or_init(Default::default).lock().unwrap();
    if let Some(d) = g.get(&ordinal) {
        return Ok(d.clone());
    }
    let ctx = CudaContext::new(ordinal).map_err(cu)?;
    let stream = ctx.default_stream();
    let d = Arc::new(Gpu { ctx, stream, modules: Mutex::new(HashMap::new()) });
    g.insert(ordinal, d.clone());
    Ok(d)
}

/// Cuda memory
pub struct CudaStorage<T: Element> {
    pub data: CudaSlice<T>,
    pub dev: Arc<Gpu>,
    pub ordinal: usize,
}

impl<T: Element> fmt::Debug for CudaStorage<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "CudaStorage<{}>(len={}, device={})", T::NAME, self.len(), self.ordinal)
    }
}

impl<T: Element> CudaStorage<T> {
    /// Len of data
    pub fn len(&self) -> usize { 
        self.data.len() 
    }

    /// Move host data to Gpu device
    pub fn from_host(host: &[T], ordinal: usize) -> Result<Self> {
        if T::CUDA_TYPE.is_none() { return Err(TensorError::Unsupported(format!("Type {} is not supported on CUDA", T::NAME)));}
        let dev = device(ordinal)?;
        let data = if host.is_empty() {
            dev.stream.alloc_zeros::<T>(1).map_err(cu)?
        } else {
            dev.stream.clone_htod(host).map_err(cu)?
        };
        Ok(CudaStorage { data, dev, ordinal })
    }

    /// Move data to Cpu
    pub fn to_host(&self) -> Result<Vec<T>> {
        self.dev.stream.clone_dtoh(&self.data).map_err(cu)
    }
}

/// Make a cuda kernel module and return a reference to CudaFunction by name
pub fn func<T: Element>(dev: &Arc<Gpu>, name: &str) -> Result<CudaFunction> {
    let key = format!("TZoR_{}", T::NAME); // Module name
    let module = {
        let mut g = dev.modules.lock().unwrap();
        if let Some(m) = g.get(&key) {
            m.clone()
        } else {
            let ctype = T::CUDA_TYPE.ok_or_else(|| TensorError::Unsupported(format!("{} on CUDA", T::NAME)))?;
            let ptx = compile_ptx(kernels::source(ctype)).map_err(cu)?;
            let m = dev.ctx.load_module(ptx).map_err(cu)?;
            g.insert(key, m.clone());
            m
        }
    };
    module.load_function(name).map_err(|e| cu(format!("Function `{name}` not found in kernel: {e}")))
}

/// Returns the CudaStorage of Tensor if on Gpu
pub fn cstore<T: Element>(t: &Tensor<T>) -> Result<&CudaStorage<T>> {
    match &*t.storage {
        Storage::Cuda(c) => Ok(c),
        _ => Err(TensorError::DeviceMismatch { lhs: t.device(), rhs: Device::Cuda(0) }),
    }
}

/// Builds Tensor of shape on the device of Cudastorage
pub fn wrap<T: Element>(data: CudaSlice<T>, like: &CudaStorage<T>, shape: &[usize]) -> Tensor<T> {
    let s = CudaStorage { data, dev: like.dev.clone(), ordinal: like.ordinal };
    Tensor::from_comp(Storage::Cuda(s), Layout::contiguous(shape))
}

/// Make a Zeroed out Gpu Storage slice of size n
fn alloc<T: Element>(c: &CudaStorage<T>, n: usize) -> Result<CudaSlice<T>> { c.dev.stream.alloc_zeros::<T>(n.max(1)).map_err(cu) }

/// Materialize any strided/broadcast/offset view into a dense buffer on the device
// Generated using AI
pub fn compact<T: Element>(t: &Tensor<T>) -> Result<Tensor<T>> {
    let c = cstore(t)?;
    let (n, nd) = (t.numel(), t.ndim());
    let mut out = alloc(c, n)?;
    if n > 0 {
        let shape: Vec<i64> = if nd == 0 { vec![1] } else { t.shape().iter().map(|&s| s as i64).collect() };
        let strides: Vec<i64> = if nd == 0 { vec![0] } else { t.strides().iter().map(|&s| s as i64).collect() };
        let shape_d = c.dev.stream.clone_htod(&shape).map_err(cu)?;
        let strides_d = c.dev.stream.clone_htod(&strides).map_err(cu)?;
        let off = t.offset();
        let f = func::<T>(&c.dev, "strided_copy")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&nd).arg(&shape_d).arg(&strides_d).arg(&off);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}

/// Parallel indexed slice gather. The input is compacted on device, then one
/// thread copies each output element from its selected source slice.
pub fn index_select<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let inner: usize = t.shape()[dim + 1..].iter().product();
    let n = out_shape.iter().product::<usize>();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let indices_d = c.dev.stream.clone_htod(indices).map_err(cu)?;
        let dim_size = t.shape()[dim];
        let index_count = indices.len();
        let f = func::<T>(&c.dev, "index_select_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&indices_d).arg(&n)
            .arg(&dim_size).arg(&index_count).arg(&inner);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, out_shape))
}

/// Gather from a dense input using one index per output element.
pub fn gather<T: Element>(t: &Tensor<T>, dim: usize, indices: &[usize], out_shape: &[usize]) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let inner: usize = t.shape()[dim + 1..].iter().product();
    let index_dim = out_shape[dim];
    let n = out_shape.iter().product::<usize>();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let indices_d = c.dev.stream.clone_htod(indices).map_err(cu)?;
        let dim_size = t.shape()[dim];
        let f = func::<T>(&c.dev, "gather_axis_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&indices_d).arg(&n)
            .arg(&dim_size).arg(&index_dim).arg(&inner);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, out_shape))
}

fn launch_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {
    let f = func::<T>(&c.dev, "merge_sort_pass_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(output).arg(input).arg(&n).arg(&run);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map(|_| ()).map_err(cu)
}

fn launch_desc_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize) -> Result<()> {
    let f = func::<T>(&c.dev, "merge_sort_desc_pass_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(output).arg(input).arg(&n).arg(&run);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map(|_| ()).map_err(cu)
}

fn launch_cmp_merge_sort_pass<T: Element>(c: &CudaStorage<T>, input: &CudaSlice<T>, output: &mut CudaSlice<T>, n: usize, run: usize, cmp_op: i32) -> Result<()> {
    let f = func::<T>(&c.dev, "merge_sort_pass_compare_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(output).arg(input).arg(&n).arg(&run).arg(&cmp_op);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map(|_| ()).map_err(cu)
}

/// Parallel device merge sort for floating point tensor
pub fn sort<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.flatten()?.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    if n < 2 { return Ok(t); }
    let mut a = alloc(c, n)?;
    let mut b = alloc(c, n)?;
    launch_merge_sort_pass(c, &c.data, &mut a, n, 1)?;
    let mut last_in_a = true;
    let mut run = 2usize;
    while run < n {
        if last_in_a {
            launch_merge_sort_pass(c, &a, &mut b, n, run)?;
        } else {
            launch_merge_sort_pass(c, &b, &mut a, n, run)?;
        }
        last_in_a = !last_in_a;
        run = run.saturating_mul(2);
    }
    let sorted = if last_in_a { a } else { b };
    Ok(wrap(sorted, c, &[n]))
}

pub fn sort_by<T: Float>(t: &Tensor<T>, compare: fn(&T, &T) -> Ordering) -> Result<Tensor<T>> {
    // For custom comparisons, fall back to CPU since CUDA can't handle arbitrary function pointers
    t.via_host(|h| {
        let mut data = h.to_vec()?;
        data.sort_by(compare);
        Tensor::from_vec(data, h.shape())
    })
}

pub fn sort_desc<T: Float>(t: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.flatten()?.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    if n < 2 { return Ok(t); }
    let mut a = alloc(c, n)?;
    let mut b = alloc(c, n)?;
    launch_desc_merge_sort_pass(c, &c.data, &mut a, n, 1)?;
    let mut last_in_a = true;
    let mut run = 2usize;
    while run < n {
        if last_in_a {
            launch_desc_merge_sort_pass(c, &a, &mut b, n, run)?;
        } else {
            launch_desc_merge_sort_pass(c, &b, &mut a, n, run)?;
        }
        last_in_a = !last_in_a;
        run = run.saturating_mul(2);
    }
    let sorted = if last_in_a { a } else { b };
    Ok(wrap(sorted, c, &[n]))
}

/// Apply UnaryOp on tensor on Gpu
pub fn unary<T: Element>(t: &Tensor<T>, op: UnaryOp) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let opi = op as i32;
        let f = func::<T>(&c.dev, "unary_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&opi);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}

/// Apply BinaryOp on tensor on Gpu
pub fn binary<T: Element>(a: &Tensor<T>, b: &Tensor<T>, op: BinaryOp, out_shape: &[usize]) -> Result<Tensor<T>> {
    let a = a.broadcast_to(out_shape)?.compact()?;
    let b = b.broadcast_to(out_shape)?.compact()?;
    let (ca, cb) = (cstore(&a)?, cstore(&b)?);
    let n = a.numel();
    let mut out = alloc(ca, n)?;
    if n > 0 {
        let opi = op as i32;
        let f = func::<T>(&ca.dev, "binary_k")?;
        let mut bl = ca.dev.stream.launch_builder(&f);
        bl.arg(&mut out).arg(&ca.data).arg(&cb.data).arg(&n).arg(&opi);
        unsafe { bl.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, ca, out_shape))
}
/// Matrix mult on Gpu
// Generated by AI
pub fn matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> Result<Tensor<T>> {
    let mut sa = batch.to_vec();
    sa.extend([m, k]);
    let mut sb = batch.to_vec();
    sb.extend([k, n]);
    let a = a.broadcast_to(&sa)?.compact()?;
    let b = b.broadcast_to(&sb)?.compact()?;
    let (ca, cb) = (cstore(&a)?, cstore(&b)?);
    let nb: usize = batch.iter().product();
    let mut out = alloc(ca, nb * m * n)?;
    if nb * m * n > 0 {
        let f = func::<T>(&ca.dev, "matmul_k")?;
        let cfg = LaunchConfig {
            grid_dim: (((n + 15) / 16) as u32, ((m + 15) / 16) as u32, nb as u32),
            block_dim: (16, 16, 1),
            shared_mem_bytes: 0,
        };
        let mut bl = ca.dev.stream.launch_builder(&f);
        bl.arg(&mut out).arg(&ca.data).arg(&cb.data).arg(&m).arg(&k).arg(&n);
        unsafe { bl.launch(cfg) }.map_err(cu)?;
    }
    let mut shape = batch.to_vec();
    shape.extend([m, n]);
    Ok(wrap(out, ca, &shape))
}

pub fn reduce<T: Element>(t: &Tensor<T>, dim: usize, op: ReduceOp, keepdim: bool) -> Result<Tensor<T>> {
    let cols = t.shape()[dim];
    if cols == 0 || t.numel() == 0 {
        return t.via_host(|h| match op {
            ReduceOp::Sum => h.sum(dim as isize, keepdim),
            ReduceOp::Max => h.max(dim as isize, keepdim),
            ReduceOp::Min => h.min(dim as isize, keepdim),
        });
    }
    let moved = t.movedim_last(dim)?.compact()?;
    let c = cstore(&moved)?;
    let rows = moved.numel() / cols;
    let mut out_shape = t.shape().to_vec();
    out_shape.remove(dim);
    let mut out = alloc(c, rows)?;
    const BLOCK: u32 = 256;
    let cfg = LaunchConfig {
        grid_dim: (rows as u32, 1, 1),
        block_dim: (BLOCK, 1, 1),
        shared_mem_bytes: BLOCK * std::mem::size_of::<T>() as u32,
    };
    let init = match op { ReduceOp::Sum => T::zero(), ReduceOp::Max => T::lowest(), ReduceOp::Min => T::highest() };
    let opi = op as i32;
    let f = func::<T>(&c.dev, "reduce_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&c.data).arg(&cols).arg(&opi).arg(&init);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    let r = wrap(out, c, &out_shape);
    if keepdim { r.unsqueeze(dim as isize) } else { Ok(r) }
}

pub fn clamp<T: Element>(t: &Tensor<T>, lo: T, hi: T) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let f = func::<T>(&c.dev, "clamp_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&lo).arg(&hi);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}


pub fn where_cond<T: Element>(cond: &Tensor<T>, a: &Tensor<T>, b: &Tensor<T>, out_shape: &[usize]) -> Result<Tensor<T>> {
    let cond = cond.broadcast_to(out_shape)?.compact()?;
    let a = a.broadcast_to(out_shape)?.compact()?;
    let b = b.broadcast_to(out_shape)?.compact()?;
    let (cc, ca, cb) = (cstore(&cond)?, cstore(&a)?, cstore(&b)?);
    let n = cond.numel();
    let mut out = alloc(cc, n)?;
    if n > 0 {
        let f = func::<T>(&cc.dev, "where_k")?;
        let mut bl = cc.dev.stream.launch_builder(&f);
        bl.arg(&mut out).arg(&cc.data).arg(&ca.data).arg(&cb.data).arg(&n);
        unsafe { bl.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, cc, out_shape))
}

pub fn scalar_op<T: Element>(t: &Tensor<T>, scalar: T, op: i32) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let c = cstore(&t)?;
    let n = t.numel();
    let mut out = alloc(c, n)?;
    if n > 0 {
        let f = func::<T>(&c.dev, "scalar_k")?;
        let mut b = c.dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&c.data).arg(&n).arg(&scalar).arg(&op);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    Ok(wrap(out, c, t.shape()))
}

pub fn fill<T: Element>(shape: &[usize], v: T, ordinal: usize) -> Result<Tensor<T>> {
    let dev = device(ordinal)?;
    let n = shape.iter().product::<usize>();
    let mut out = if n > 0 {
        unsafe {dev.stream.alloc::<T>(n).map_err(cu)?}
    } else {
        dev.stream.alloc_zeros::<T>(1).map_err(cu)?
    };
    if n > 0 {
        let f = func::<T>(&dev, "fill_k")?;
        let mut b = dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&n).arg(&v);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    let c = CudaStorage { data: out, dev: dev.clone(), ordinal };
    Ok(Tensor::from_comp(Storage::Cuda(c), Layout::contiguous(shape)))
}

pub fn arange<T: Element>(start: T, end: T, step: T, ordinal: usize) -> Result<Tensor<T>> {
    let dev = device(ordinal)?;
    let mut v = Vec::new();
    let mut x = start;
    while (step > T::zero() && x < end) || (step < T::zero() && x > end) {
        v.push(x);
        x += step;
    }
    let n = v.len();
    let mut out = unsafe {dev.stream.alloc::<T>(n).map_err(cu)?};
    if n > 0 {
        let f = func::<T>(&dev, "arange_k")?;
        let mut b = dev.stream.launch_builder(&f);
        b.arg(&mut out).arg(&n).arg(&start).arg(&step);
        unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    }
    let c = CudaStorage { data: out, dev, ordinal };
    Ok(Tensor::from_comp(Storage::Cuda(c), Layout::contiguous(&[n])))
}

pub fn softmax<T: Float>(t: &Tensor<T>, dim: usize) -> Result<Tensor<T>> {
    let cols = t.shape()[dim];
    if cols == 0 || t.numel() == 0 {
        return t.via_host(|h| h.softmax(dim as isize));
    }
    let moved = t.movedim_last(dim)?.compact()?;
    let c = cstore(&moved)?;
    let rows = moved.numel() / cols;
    let mut out = alloc(c, rows * cols)?;
    const BLOCK: usize = 256;
    let cfg = LaunchConfig {
        grid_dim: (((cols + BLOCK - 1) / BLOCK) as u32, rows as u32, 1),
        block_dim: (BLOCK as u32, 1, 1),
        shared_mem_bytes: BLOCK as u32 * std::mem::size_of::<T>() as u32 * 2,
    };
    let f = func::<T>(&c.dev, "softmax_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&c.data).arg(&rows).arg(&cols);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    let r = wrap(out, c, moved.shape());
    r.movedim_last(dim)
}

pub fn layer_norm<T: Float>(t: &Tensor<T>, eps: T) -> Result<Tensor<T>> {
    let cols = t.shape()[t.ndim() - 1];
    if cols == 0 || t.numel() == 0 {
        return t.via_host(|h| h.layer_norm(eps));
    }
    let c = cstore(&t)?;
    let rows = t.numel() / cols;
    let mut out = alloc(c, rows * cols)?;
    const BLOCK: usize = 256;
    let cfg = LaunchConfig {
        grid_dim: (((cols + BLOCK - 1) / BLOCK) as u32, rows as u32, 1),
        block_dim: (BLOCK as u32, 1, 1),
        shared_mem_bytes: BLOCK as u32 * std::mem::size_of::<T>() as u32 * 2,
    };
    let f = func::<T>(&c.dev, "layer_norm_k")?;
    let mut b = c.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&c.data).arg(&rows).arg(&cols).arg(&eps);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    Ok(wrap(out, c, t.shape()))
}

pub fn masked_select<T: Element>(t: &Tensor<T>, mask: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let mask = mask.compact()?;
    let (ct, cm) = (cstore(&t)?, cstore(&mask)?);
    let n = t.numel();
    
    // First pass: count true elements
    let count_d = ct.dev.stream.alloc_zeros::<usize>(1).map_err(cu)?;
    let f = func::<T>(&ct.dev, "masked_select_k")?;
    let cfg = LaunchConfig::for_num_elems(n as u32);
    let mut temp = alloc(ct, 1)?;
    let mut b = ct.dev.stream.launch_builder(&f);
    b.arg(&mut temp).arg(&ct.data).arg(&cm.data).arg(&n).arg(&count_d);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    
    let count_vec = ct.dev.stream.clone_dtoh(&count_d).map_err(cu)?;
    let count = count_vec[0];
    
    if count == 0 {
        return Ok(wrap(alloc(ct, 1)?, ct, &[1]));
    }
    
    // Second pass: actually select
    let mut out = alloc(ct, count)?;
    let count_d = ct.dev.stream.alloc_zeros::<usize>(1).map_err(cu)?;
    let mut b = ct.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&ct.data).arg(&cm.data).arg(&n).arg(&count_d);
    unsafe { b.launch(cfg) }.map_err(cu)?;
    
    Ok(wrap(out, ct, &[count]))
}

pub fn scatter<T: Element>(t: &Tensor<T>, dim: usize, index: &Tensor<i64>, src: &Tensor<T>) -> Result<Tensor<T>> {
    let t = t.compact()?;
    let src = src.compact()?;
    let ct = cstore(&t)?;
    let csrc = cstore(&src)?;
    let n = src.numel();
    let mut out = alloc(ct, t.numel())?;
    let f_copy = func::<T>(&ct.dev, "fill_k")?;
    let numel = t.numel();
    let zero = T::zero();
    let mut b_copy = ct.dev.stream.launch_builder(&f_copy);
    b_copy.arg(&mut out).arg(&numel).arg(&zero);
    unsafe { b_copy.launch(LaunchConfig::for_num_elems(numel as u32)) }.map_err(cu)?;
    
    // Scatter
    let index_data = index.host_data()?;
    let index_d = ct.dev.stream.clone_htod(&index_data.iter().map(|&i| i as usize).collect::<Vec<_>>()).map_err(cu)?;
    let dim_size = t.shape()[dim];
    let inner: usize = t.shape()[dim + 1..].iter().product();
    
    let f = func::<T>(&ct.dev, "scatter_k")?;
    let mut b = ct.dev.stream.launch_builder(&f);
    b.arg(&mut out).arg(&csrc.data).arg(&index_d).arg(&n).arg(&dim_size).arg(&inner);
    unsafe { b.launch(LaunchConfig::for_num_elems(n as u32)) }.map_err(cu)?;
    
    Ok(wrap(out, ct, t.shape()))
}
```

### `src/display.rs`

- 2,636 bytes; 73 lines; SHA-256 `815d6bcf4e98609eea67ce4f610e36b71d5493deac2b859df61d3a1828da87dd`.

```rust
use crate::dtype::Element;
use crate::tensor::Tensor;
use std::{error::Error, fmt::{self, Display}};

const EDGE: usize = 3;

// Write the nested tensor data in proper fmt to the formatter
// Made using AI 
fn _fmt_helper<T: Element>(f: &mut fmt::Formatter<'_>, data: &[T], shape: &[usize], depth: usize) -> fmt::Result {
    if shape.is_empty() {
        return write!(f, "{}", data[0]);
    }
    let n = shape[0];
    let inner: usize = shape[1..].iter().product();
    let sep = if shape.len() > 1 { format!(",\n{}", " ".repeat(depth + 8)) } else { ", ".to_string() };
    write!(f, "[")?;
    let show = |f: &mut fmt::Formatter<'_>, i: usize| _fmt_helper(f, &data[i * inner..(i + 1) * inner], &shape[1..], depth + 1);
    if n > 2 * EDGE {
        for i in 0..EDGE { show(f, i)?; write!(f, "{sep}")?; }
        write!(f, "...{sep}")?;
        for i in n - EDGE..n { show(f, i)?; if i + 1 < n { write!(f, "{sep}")?; } }
    } else {
        for i in 0..n { show(f, i)?; if i + 1 < n { write!(f, "{sep}")?; } }
    }
    write!(f, "]")
}

impl<T: Element> Display for Tensor<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self.to_vec() {
            Ok(data) => {
                write!(f, "Tensor(")?;
                // Pastes the nested tensor here
                if data.is_empty() {
                    write!(f, "[]")?; 
                } else {
                    _fmt_helper(f, &data, self.shape(), 0)?; 
                }
                write!(f, ", shape={:?}, dtype={}, device={})", self.shape(), T::NAME, self.device())
            }
            Err(e) => write!(f, "Tensor(Corrupt: {e})"),
        }
    }
}

impl <T:Element> Tensor<T>{

    /// Raw print of tensor no trunctation
    pub fn rprint(t: &Tensor<T>) -> Result<(),Box<dyn Error>>{
        let (data,shape) = (&*t.host_data()?,t.shape());
        _raw_fmt_helper(data, shape, 0)
    }
    
}

fn _raw_fmt_helper<T: Element>(data: &[T], shape: &[usize], depth: usize) -> Result<(), Box<dyn Error>> {
    if shape.is_empty() { println!("{}", data[0]);return Ok(()) }
    let n = shape[0];
    let inner: usize = shape[1..].iter().product();
    let sep = if shape.len() > 1 { format!(",\n{}", " ".repeat(depth + 8)) } else { ", ".to_string() };
    println!("[");
    let show = |i: usize| _raw_fmt_helper(&data[i * inner..(i + 1) * inner], &shape[1..], depth + 1);
    for i in 0..n { show(i)?; if i + 1 < n { println!("{sep}"); } }
    println!("]");
    return Ok(())
}


impl<T: Element> fmt::Debug for Tensor<T> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result { 
        Display::fmt(self, f) 
    }
}
```

### `src/dtype.rs`

- 5,325 bytes; 172 lines; SHA-256 `731079c17d920f7728e33c3f6d680b4f26e157e29299b2fe2eed09f31353ee8d`.

```rust
use std::fmt::{Debug, Display};
use std::ops::{Add, AddAssign, Div, DivAssign, Mul, MulAssign, Neg, Sub, SubAssign};

/// Extra bounds an element needs to live in CUDA memory. Empty without the `cuda` feature.
#[cfg(feature = "cuda")]
pub trait DeviceElem: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin {}
#[cfg(feature = "cuda")]
impl<T: cudarc::driver::DeviceRepr + cudarc::driver::ValidAsZeroBits + Unpin> DeviceElem for T {}

#[cfg(not(feature = "cuda"))]
pub trait DeviceElem {}
#[cfg(not(feature = "cuda"))]
impl<T> DeviceElem for T {}
// Done to support uint
pub trait _Element: Copy + Send + Sync + 'static + PartialOrd + Debug + Display + Add<Output = Self> + Sub<Output = Self> + Mul<Output = Self> + Div<Output = Self> + DeviceElem + AddAssign<Self> + SubAssign<Self> + MulAssign<Self> + DivAssign<Self> {
    const NAME: &'static str;
    const CUDA_TYPE: Option<&'static str>;
    fn zero() -> Self;
    fn one() -> Self;
    fn lowest() -> Self;
    fn highest() -> Self;
    fn from_f64(v: f64) -> Self;
    fn to_f64(self) -> f64;
    fn from_f32(v: f32) -> Self;
    fn to_f32(self) -> f32;
    fn max(self,other: Self) -> Self{
        if self.ge(&other){
            self
        }else{
            other
        }
    }
    fn min(self,other: Self) -> Self{
        if self.le(&other){
            self
        }else{
            other
        }
    }
    fn clamp(self,lb: Self,ub:Self) -> Self{
        lb.max(self.min(ub))
    }

    fn map(self,f: impl Fn(Self) -> Self ) -> Self{
        f(self)
    }

}

pub trait Element: _Element + Neg<Output = Self>{
    fn abs(self) -> Self {
        if self < Self::zero() { -self } else { self }
    }

    fn sign(self) -> Self{
        if self < Self::zero() { -Self::one()}else{Self::one()}
    }
}


pub trait Float: Element {
    fn epsilon() -> Self;
    fn exp(self) -> Self;
    fn ln(self) -> Self;
    fn log(self,base:Self) -> Self;
    fn sqrt(self) -> Self;
    fn sin(self) -> Self;
    fn cos(self) -> Self;
    fn tanh(self) -> Self;
    fn powf(self, e: Self) -> Self;
    fn square(self) -> Self;
    fn cube(self) -> Self;
    fn floor(self) -> Self;
    fn ceil(self) -> Self;
    fn is_nan(self) -> bool;
}

macro_rules! impl_float {
    ($t:ty, $name:expr, $cuda:expr) => {
        impl _Element for $t{
            const NAME: &'static str = $name;
            const CUDA_TYPE: Option<&'static str> = Some($cuda);
            fn zero() -> Self { 0.0 }
            fn one() -> Self { 1.0 }
            fn lowest() -> Self { <$t>::NEG_INFINITY }
            fn highest() -> Self { <$t>::INFINITY }
            fn from_f64(v: f64) -> Self { v as $t }
            fn to_f64(self) -> f64 { self as f64 }
            fn from_f32(v: f32) -> Self{v as $t}
            fn to_f32(self) -> f32{self as f32}
        }

        impl Element for $t {}

        impl Float for $t {
            fn exp(self) -> Self { <$t>::exp(self) }
            fn ln(self) -> Self { <$t>::ln(self) }
            fn sqrt(self) -> Self { <$t>::sqrt(self) }
            fn sin(self) -> Self { <$t>::sin(self) }
            fn cos(self) -> Self { <$t>::cos(self) }
            fn tanh(self) -> Self { <$t>::tanh(self) }
            fn powf(self, e: Self) -> Self { <$t>::powf(self, e) }
            fn log(self, base:Self) -> Self { <$t>::log(self,base) }
            fn square(self) -> Self { <$t>::powf(self, 2.0) }
            fn cube(self) -> Self { <$t>::powf(self, 3.0) }
            fn floor(self) -> Self { <$t>::floor(self) }
            fn ceil(self) -> Self { <$t>::ceil(self) }
            fn is_nan(self) -> bool { <$t>::is_nan(self) }
            fn epsilon() -> Self { <$t>::EPSILON }
        }
    };
}

macro_rules! impl_int {
    ($t:ty, $name:expr) => {
        impl _Element for $t{
            const NAME: &'static str = $name;
            const CUDA_TYPE: Option<&'static str> = None;
            fn zero() -> Self { 0 }
            fn one() -> Self { 1 }
            fn lowest() -> Self { <$t>::MIN }
            fn highest() -> Self { <$t>::MAX }
            fn from_f64(v: f64) -> Self { v as $t }
            fn to_f64(self) -> f64 { self as f64 }
            fn from_f32(v: f32) -> Self{v as $t}
            fn to_f32(self) -> f32{self as f32}
        }

        impl Element for $t {}
    };
}


macro_rules! impl_uint {
    ($t:ty, $name:expr) => {
        impl _Element for $t {
            const NAME: &'static str = $name;
            const CUDA_TYPE: Option<&'static str> = None;
            fn zero() -> Self { 0 }
            fn one() -> Self { 1 }
            fn lowest() -> Self { <$t>::MIN }
            fn highest() -> Self { <$t>::MAX }
            fn from_f64(v: f64) -> Self { v as $t }
            fn to_f64(self) -> f64 { self as f64 }
            fn from_f32(v: f32) -> Self{v as $t}
            fn to_f32(self) -> f32{self as f32}
        }
    };
}

// Generative macro calls to finihs the impl of the traits for rust types 

impl_float!(f32, "f32", "float"); 
impl_float!(f64, "f64", "double");

impl_uint!(u8,"u8");
impl_uint!(u16,"u16");
impl_uint!(u32,"u32");
impl_uint!(u64,"u64");
impl_uint!(usize,"usize");

impl_int!(i8, "i8");
impl_int!(i16, "i16");
impl_int!(i32, "i32");
impl_int!(i64, "i64");
impl_int!(isize, "isize");

pub enum Dtype<T>{
    dim1(T),
    dim2(T,T),
    dim3(T,T,T)
}
```

### `src/error.rs`

- 1,282 bytes; 33 lines; SHA-256 `d2a8ae2ca7f4185dde5d3de12319a691cd9edcf1e50e4b0694622f61bd478f27`.

```rust
use std::{error::Error, fmt};
use Utilities::device::Device::Device;

#[derive(Debug)]
pub enum TensorError {
    ShapeMismatch { op: &'static str, lhs: Vec<usize>, rhs: Vec<usize> },
    InvalidShape(String),
    InvalidDim { dim: isize, ndim: usize },
    DeviceMismatch { lhs: Device, rhs: Device },
    Unsupported(String),
    Cuda(String),
    Custom(String)
}

pub type TensorResult<T> = std::result::Result<T, TensorError>;
pub type Result<T> = std::result::Result<T, TensorError>;

impl Error for TensorError {}

impl fmt::Display for TensorError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            TensorError::ShapeMismatch { op, lhs, rhs } => {write!(f, "Shape mismatch for `{op}`, {lhs:?} != {rhs:?}")}
            TensorError::InvalidShape(s) => write!(f, "Invalid shape: {s}"),
            TensorError::InvalidDim { dim, ndim } => {write!(f, "Dim {dim} not present for tensor with {ndim} dims")}
            TensorError::DeviceMismatch { lhs, rhs } => {write!(f, "Device mismatch: {lhs} != {rhs}")}
            TensorError::Unsupported(s) => write!(f, "Unsupported: {s}"),
            TensorError::Cuda(s) => write!(f, "Cuda error: {s}"),
            TensorError::Custom(s) => write!(f, "Error: {s}"),
        }
    }
}

```

### `src/layout.rs`

- 9,846 bytes; 264 lines; SHA-256 `f4bdbd68024786cf1ca8b147d2d3855f78d3efbfeb19f9d2330ba094f77f14f1`.

```rust
use crate::error::{TensorResult, TensorError};

#[derive(Clone, Debug, PartialEq, Eq)]
pub struct Layout {
    shape: Vec<usize>,
    strides: Vec<isize>,
    offset: usize,
}

/// Get strides array from shape for contigious block 
// eg : [3,4] -> [4,1] i.e to move in 1st dim we need to move by 4 mem blocks and to move in 2nd dim we need to move 1 mem block
pub fn contiguous_strides(shape: &[usize]) -> Vec<isize> {
    let mut strides = vec![0isize; shape.len()];
    let mut acc = 1isize;
    for i in (0..shape.len()).rev() {
        strides[i] = acc;
        acc *= shape[i].max(1) as isize;
    }
    strides
}

/// Handle the -tve indexing in dims
pub fn normalize_dim(dim: isize, ndim: usize) -> TensorResult<usize> {
    let n = ndim as isize;
    if dim >= -n && dim < n {
        Ok(if dim < 0 { (dim + n) as usize } else { dim as usize })
    } else {
        Err(TensorError::InvalidDim { dim, ndim })
    }
}

/// Like normalize_dim but allows dim = ndim for unsqueeze op
pub fn normalize_dim_inclusive(dim: isize, ndim: usize) -> TensorResult<usize> {
    let n = ndim as isize + 1;
    if dim >= -n && dim < n {
        Ok(if dim < 0 { (dim + n) as usize } else { dim as usize })
    } else {
        Err(TensorError::InvalidDim { dim, ndim })
    }
}

/// Tensor broadcasting during any ops 
pub fn broadcast_shapes(a: &[usize], b: &[usize]) -> TensorResult<Vec<usize>> {
    let n = a.len().max(b.len());
    let mut out = vec![0; n];
    let (la,lb) = (a.len(),b.len());
    for i in 0..n {
        // The extra dims are init to 1
        let da = if i < n - la { 1 } else { a[i - (n - la)] };
        let db = if i < n - lb { 1 } else { b[i - (n - lb)] };
        out[i] = if da == db || db == 1 {da} else if da == 1 {db} else {return Err(TensorError::ShapeMismatch {op: "Tensor broadcats",lhs: a.to_vec(),rhs: b.to_vec()});};
    }
    Ok(out)
}

impl Layout {
    
    /// Make a contigious layout
    pub fn contiguous(shape: &[usize]) -> Self {
        Layout { shape: shape.to_vec(), strides: contiguous_strides(shape), offset: 0 }
    }

    /// Make a Arbitrary layout
    pub fn new(shape: Vec<usize>, strides: Vec<isize>, offset: usize) -> TensorResult<Self> {
        if shape.len() != strides.len() {
            return Err(TensorError::InvalidShape(format!("Shape {:?} and Strides {:?} of diff dim",shape, strides)));
        }
        Ok(Layout { shape, strides, offset })
    }
    /// Get layout shape
    pub fn shape(&self) -> &[usize] { &self.shape }
    /// Get layout strides 
    pub fn strides(&self) -> &[isize] { &self.strides }
    /// Get layout offset 
    pub fn offset(&self) -> usize { self.offset }
    /// Get layout ndim 
    pub fn ndim(&self) -> usize { self.shape.len() }
    /// Get no of elem in a layout  
    pub fn numel(&self) -> usize { self.shape.iter().product() }

    /// Check if a layout is contigious
    pub fn is_contiguous(&self) -> bool {
        let mut expected = 1isize;
        for (&s, &st) in self.shape.iter().zip(&self.strides).rev() {
            if s != 1 && st != expected {
                return false;
            }
            expected *= s as isize;
        }
        true
    }

    /// Reshape a layout
    pub fn reshape(&self, new_shape: &[usize]) -> TensorResult<Layout> {
        if new_shape.iter().product::<usize>() != self.numel() {
            return Err(TensorError::InvalidShape(format!("Inconsistent layout {:?} cannot reshape into {:?}",self.shape, new_shape)));
        }
        if !self.is_contiguous() {
            return Err(TensorError::InvalidShape("Non-Contigious layout, for reshape continous is required".into()));
        }
        Ok(Layout { shape: new_shape.to_vec(), strides: contiguous_strides(new_shape), offset: self.offset })
    }


    /// Takes a 0 indexed array containing all elems till n-1
    /// And then based on the value at that idx convertes the shape[idx] and layout[idx] to shape[dims[idx]] and layout[dims[idx]]
    /// Reorders layout shape and strides based on dims provided
    pub fn permute(&self, dims: &[usize]) -> TensorResult<Layout> {
        let n = self.ndim();
        let mut seen = vec![false; n];
        if dims.len() != n || dims.iter().any(|&d| d >= n || std::mem::replace(&mut seen[d], true)) {
            return Err(TensorError::InvalidShape(format!("{:?} is not a permutation of 0..{}", dims, n)));
        }
        Ok(Layout {shape: dims.iter().map(|&d| self.shape[d]).collect(),strides: dims.iter().map(|&d| self.strides[d]).collect(),offset: self.offset})
    }

    /// Transpose along d0  and d1
    pub fn transpose(&self, d0: usize, d1: usize) -> TensorResult<Layout> {
        let mut dims: Vec<usize> = (0..self.ndim()).collect();
        if d0 >= dims.len() || d1 >= dims.len() {
            return Err(TensorError::InvalidDim { dim: d0.max(d1) as isize, ndim: self.ndim() });
        }
        dims.swap(d0, d1);
        self.permute(&dims)
    }

    /// Creates a new reshaped Layout according to target shape
    pub fn broadcast_to(&self, target: &[usize]) -> TensorResult<Layout> {
        let (n,nd) = (target.len(),self.ndim());
        if n < nd { return Err(TensorError::ShapeMismatch { op: "Broadcast to", lhs: self.shape.clone(), rhs: target.to_vec() });}
        let extra = n - nd;
        let mut strides = vec![0isize; n];
        for i in 0..n {
            if i < extra {
                strides[i] = 0;
            }else{
                let (s, st) = (self.shape[i - extra], self.strides[i - extra]);
                if s == target[i] {
                    strides[i] = st;
                } else if s == 1 {
                    strides[i] = 0; // shape == 1 means no stride
                } else {
                    return Err(TensorError::ShapeMismatch { op: "Broadcast to", lhs: self.shape.clone(), rhs: target.to_vec() });
                }
            }
        }
        Ok(Layout { shape: target.to_vec(), strides, offset: self.offset })
    }

    /// Slice along dim, from st to st+l
    pub fn narrow(&self, dim: usize, st: usize, l: usize) -> TensorResult<Layout> {
        if dim >= self.ndim() || st > self.shape[dim] || l > self.shape[dim] - st { return Err(TensorError::InvalidShape(format!("Narrow(dim={dim}, start={st}, len={l}) out of bounds for {:?}",self.shape))); }
        let mut out = self.clone();
        out.shape[dim] = l;
        if l > 0 {
            out.offset = (self.offset as isize + st as isize * self.strides[dim]) as usize;
        }
        Ok(out)
    }

    /// From the selected dim take the index th elem and remove that dim 
    /// eg : dim= 3 x 2 x 4  we so select(2,1) we are doing is selecting 2nd dim i.e [,,4] and from this array remove the 1st elem in the dim i.e 4th dim willl have 0,2,3 since 1th elem from that dim is removed
    pub fn select(&self, dim: usize, index: usize) -> TensorResult<Layout> {
        let mut l = self.narrow(dim, index, 1)?;
        l.shape.remove(dim);
        l.strides.remove(dim);
        Ok(l)
    }

    /// Adds a new dim with size 1
    pub fn unsqueeze(&self, dim: usize) -> Layout {
        let mut out = self.clone();
        let st = if dim < out.ndim() { out.strides[dim] * out.shape[dim] as isize } else { 1 };
        out.shape.insert(dim, 1);
        out.strides.insert(dim, st);
        out
    }

    /// Removes the dim if dim have a singular elem
    pub fn squeeze(&self, dim: usize) -> TensorResult<Layout> {
        if dim >= self.ndim() || self.shape[dim] != 1 { return Err(TensorError::InvalidShape(format!("Cannot squeeze dim:{dim} of {:?}", self.shape)));}
        let mut out = self.clone();
        out.shape.remove(dim);
        out.strides.remove(dim);
        Ok(out)
    }

    /// Reverse iteration view of dim by altering strides in retunred layout
    pub fn flip(&self, dim: usize) -> TensorResult<Layout> {
        if dim >= self.ndim() { return Err(TensorError::InvalidDim { dim: dim as isize, ndim: self.ndim() });}
        let mut out = self.clone();
        // Offset is last elem of the dim
        if self.shape[dim] > 0 {
            out.offset = (self.offset as isize + (self.shape[dim] as isize - 1) * self.strides[dim]) as usize;
        }
        // negative stride to iter along dim in rev
        out.strides[dim] = -self.strides[dim];
        Ok(out)
    }
    
    pub fn offsets(&self) -> StridedIter {
        StridedIter {shape: self.shape.clone(),strides: self.strides.clone(),idx: vec![0; self.shape.len()],cur: self.offset as isize,rem: self.numel()}
    }
}

pub struct StridedIter {
    shape: Vec<usize>,
    strides: Vec<isize>,
    idx: Vec<usize>,
    cur: isize,
    rem: usize,
}

impl Iterator for StridedIter {
    type Item = usize;
    // Multi dimension iterator logic made using AI
    fn next(&mut self) -> Option<usize> {
        if self.rem == 0 {
            return None;
        }
        let out = self.cur as usize;
        self.rem -= 1;
        for d in (0..self.shape.len()).rev() {
            self.idx[d] += 1;
            self.cur += self.strides[d];
            if self.idx[d] < self.shape[d] {
                break;
            }
            self.cur -= self.strides[d] * self.shape[d] as isize;
            self.idx[d] = 0;
        }
        Some(out)
    }

    fn all<F>(&mut self,mut f: F) -> bool
    where
        Self: Sized,
        F: FnMut(Self::Item) -> bool,
    {
        while let Some(z) = self.next(){
            if !f(z){
                return false
            }
        }
        return true
    }

    fn any<F>(&mut self,mut f: F) -> bool
    where
        Self: Sized,
        F: FnMut(Self::Item) -> bool,
    {
        while let Some(z) = self.next(){
            if f(z){
                return true 
            }
        }
        return false 
    }

    fn size_hint(&self) -> (usize, Option<usize>) {
        (self.rem, Some(self.rem))
    }
}
```

### `src/lib.rs`

- 230 bytes; 13 lines; SHA-256 `32b35a9852af4f41189c8ccc13945d192824811ded14f9d5a3c71a548314c676`.

```rust
pub mod display;
pub mod dtype;
pub mod error;
pub mod tensor;
pub mod storage;
pub mod layout;
pub mod par;
pub mod ops_elementwise;
pub mod ops_linalg;
pub mod ops_stats;
#[cfg(feature = "cuda")]
pub mod cuda;
pub mod autograd;
```

### `src/ops_elementwise.rs`

- 17,924 bytes; 450 lines; SHA-256 `18563f2335aa4d6b008fd249a41a976e51d4bd3a1a34b2e50d086b1876d6cea8`.

```rust
use crate::dtype::{Element, Float};
use crate::error::{TensorResult, TensorError};
use crate::layout::broadcast_shapes;
use crate::par;
use crate::storage::Storage;
use crate::tensor::Tensor;
use std::ops::{Add, Div, Mul, Neg, Sub};

/// OP codes in CUDA kernels
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum UnaryOp { Neg, Abs, Exp, Ln, Sqrt, Sin, Cos, Tanh, Sigmoid, Relu, Recip, Square, Gelu, Floor, Ceil }

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum BinaryOp { Add, Sub, Mul, Div, Max, Min, Eq, Neq, Gt, Lt, Ge, Le, Pow }

impl<T: Element> Tensor<T> {

    /// Apply Unary op on tensors
    pub fn unary_with(&self, _op: UnaryOp, f: impl Fn(T) -> T + Sync + Send) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => self.map(f),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::unary(self, _op),
        }
    }

    /// Apply binary op using zipped tensors
    pub fn zip_with(&self, rhs: &Self, _op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {
        self.same_device(rhs)?;
        let out_shape = broadcast_shapes(self.shape(), rhs.shape())?;
        match (&*self.storage, &*rhs.storage) {
            (Storage::Cpu(a), Storage::Cpu(b)) => {
                let data: Vec<T> = if self.shape() == rhs.shape() && self.is_contiguous() && rhs.is_contiguous() {
                    let (n, oa, ob) = (self.numel(), self.offset(), rhs.offset());
                    par::zip_slices(&a[oa..oa + n], &b[ob..ob + n], |&x, &y| f(x, y))
                } else {
                    let la = self.layout.broadcast_to(&out_shape)?;
                    let lb = rhs.layout.broadcast_to(&out_shape)?;
                    la.offsets().zip(lb.offsets()).map(|(i, j)| f(a[i], b[j])).collect()
                };
                Tensor::from_vec(data, &out_shape)
            }
            #[cfg(feature = "cuda")]
            (Storage::Cuda(_), Storage::Cuda(_)) => crate::cuda::binary(self, rhs, _op, &out_shape),
            #[cfg(feature = "cuda")]
            _ => Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: rhs.device() }),
        }
    }

    /// Apply binary Scalar Op
    pub fn scalar_op(&self, v: T, op: BinaryOp, f: impl Fn(T, T) -> T + Sync + Send) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => self.map(move |x| f(x, v)),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::scalar_op(self, v, op as i32),
        }
    }
    

    /// No of elems
    pub fn count(&self) -> usize{ self.numel()}

    /// Element wise Negation 
    pub fn neg(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Neg, |x| -x) 
    }

    /// Element wise Absolute
    pub fn abs(&self) -> TensorResult<Self> { self.unary_with(
        UnaryOp::Abs, |x| Element::abs(x)) 
    }

    /// Element wise Square 
    pub fn square(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Square, |x| x * x) 
    }

    /// Element wise clamping 
    pub fn clamp(&self, lo: T, hi: T) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => self.map(|t| t.map(|x| if x < lo { lo } else if x > hi { hi } else { x })),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::clamp(self, lo, hi),
        }
    }

    /// Element wise Addition 
    pub fn add(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Add, |a, b| a + b) 
    }

    /// Element wise Subtraction 
    pub fn sub(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Sub, |a, b| a - b) 
    }

    /// Element wise multiplication 
    pub fn mul(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Mul, |a, b| a * b) 
    }

    /// Element wise division
    pub fn div(&self, rhs: &Self) -> TensorResult<Self> { 
        self.zip_with(rhs, BinaryOp::Div, |a, b| a / b) 
    }

    /// Element wise max
    pub fn maximum(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Max, |a, b| if a > b { a } else { b })
    }

    /// Element wise min
    pub fn minimum(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Min, |a, b| if a < b { a } else { b })
    }

    /// Element wise relu 
    pub fn relu(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Relu, |x| if x > T::zero() { x } else { T::zero() })
    }

    /// Thresholding for floating point eq comparisons
    pub fn thresh_eq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{
        self.zip_with(rhs, BinaryOp::Eq, |a, b| if (a-b).abs() <= thresh.unwrap_or(T::from_f64(0.01)) { T::one() } else { T::zero() })
    }

    /// Thresholding for floating point neq comparisons
    pub fn thresh_neq_t(&self,rhs: &Self,thresh: Option<T>) -> TensorResult<Self>{
        self.zip_with(rhs, BinaryOp::Neq, |a, b| if (a-b).abs() > thresh.unwrap_or(T::from_f64(0.01)) { T::one() } else { T::zero() })
    }

    /// Equals to 
    pub fn eq_t(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Eq, |a, b| if a == b { T::one() } else { T::zero() })
    }

    /// Not Equals to 
    pub fn neq_t(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Neq, |a, b| if a != b { T::one() } else { T::zero() })
    }

    /// Greater than 
    pub fn gt(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Gt, |a, b| if a > b { T::one() } else { T::zero() })
    }
    
    /// Less than 
    pub fn lt(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Lt, |a, b| if a < b { T::one() } else { T::zero() })
    }

    /// Greater than equal to  
    pub fn ge(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Ge, |a, b| if a >= b { T::one() } else { T::zero() })
    }

    /// Less than equal to 
    pub fn le(&self, rhs: &Self) -> TensorResult<Self> {
        self.zip_with(rhs, BinaryOp::Le, |a, b| if a <= b { T::one() } else { T::zero() })
    }

    /// Scaler Addition 
    pub fn add_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Add, |a, b| a + b) 
    }

    /// Scaler Subtraction 
    pub fn sub_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Sub, |a, b| a - b) 
    }

    /// Scaler Multiplication 
    pub fn mul_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Mul, |a, b| a * b) 
    }

    /// Scaler division
    pub fn div_scalar(&self, v: T) -> TensorResult<Self> {
        self.scalar_op(v, BinaryOp::Div, |a, b| a / b) 
    }
    
    /// Map a and b to same shape and based on elem of self if not like zero use elem from z,else elem from y
    pub fn where_cond(&self, a: &Self, b: &Self) -> TensorResult<Self> {
        self.same_device(a)?;
        self.same_device(b)?;
        let shape = broadcast_shapes(&broadcast_shapes(self.shape(), a.shape())?, b.shape())?;
        match (&*self.storage, &*a.storage, &*b.storage) {
            (Storage::Cpu(_), Storage::Cpu(_), Storage::Cpu(_)) => {
                let m = self.broadcast_to(&shape)?.to_vec()?;
                let x = a.broadcast_to(&shape)?.to_vec()?;
                let y = b.broadcast_to(&shape)?.to_vec()?;
                let out: Vec<T> = (0..m.len()).map(|i| if m[i] != T::zero() { x[i] } else { y[i] }).collect();
                Tensor::from_vec(out, &shape)?.to_device(self.device())
            }
            #[cfg(feature = "cuda")]
            (Storage::Cuda(_), Storage::Cuda(_), Storage::Cuda(_)) => crate::cuda::where_cond(self, a, b, &shape),
            #[cfg(feature = "cuda")]
            _ => Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: a.device() }),
        }
    }

    fn _tri(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {
        let l = self.ndim();
        if l < 2 { return Err(TensorError::InvalidShape("Tri need atleast 2 dims".into()));}
        let (r, c) = (self.shape()[l - 2], self.shape()[l - 1]);
        let mask = Tensor::from_fn(&[r, c], |ix| {
            let (i, j) = (ix[0] as isize, ix[1] as isize);
            if (lower && j - i <= diagonal) || (!lower && j - i >= diagonal) { T::one() } else { T::zero() }
        }).to_device(self.device())?;
        mask.where_cond(self, &self.zeros_like())
    }

    /// Lower triangle below shifted diagonal [0 to get normal]
    pub fn tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, true) }

    /// Lower trinagle below diagonal
    pub fn lower_triangle(&self) -> TensorResult<Self> { self._tri(0, true) }

    /// Upper triangle above shifted diagonal [0 to get normal]
    pub fn triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri(diagonal, false) }

    /// Upper trinagle above diagonal
    pub fn upper_triangle(&self) -> TensorResult<Self> { self._tri(0, false) }

    fn _tri_alt(&self, diagonal: isize, lower: bool) -> TensorResult<Self> {
        let l = self.ndim();
        if l < 2 { return Err(TensorError::InvalidShape("Tri need atleast 2 dims".into()));}
        let (r, c) = (self.shape()[l - 2], self.shape()[l - 1]);
        let mask = Tensor::from_fn(&[r, c], |ix| {
            let (i, j) = (ix[0] as isize, ix[1] as isize);
            let j_mask = (c as isize - 1) + diagonal - i;
            if (lower && j >= j_mask) || (!lower && j <= j_mask) {T::one()} else {T::zero()}
        }).to_device(self.device())?;
        mask.where_cond(self, &self.zeros_like())
    }

    /// Internal helper
    fn logic_reduce(&self,f: impl FnMut(T) -> bool,all:bool) -> TensorResult<bool>{
        let k = self.to_vec()?;
        if all{
            Ok(k.into_iter().all(f))
        }else{
            Ok(k.into_iter().any(f))
        }
    }

    /// Applies All on Tensor
    pub fn all(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, true)}

    /// Applies Any on Tensor
    pub fn any(&self,f: impl FnMut(T) -> bool) -> TensorResult<bool>{self.logic_reduce(f, false)}


    /// Lower triangle below shifted alternate diagonal [0 to get normal]
    pub fn alt_tril(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, true) }

    /// Lower triangle below alternate diagonal
    pub fn alt_lower_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, true) }

    /// Upper triangle above shifted alternate diagonal [0 to get normal]
    pub fn alt_triu(&self, diagonal: isize) -> TensorResult<Self> { self._tri_alt(diagonal, false) }

    /// Upper triangle above alternate diagonal
    pub fn alt_upper_triangle(&self) -> TensorResult<Self> { self._tri_alt(0, false) }

}

impl<T: Float> Tensor<T> {

    /// Element wise exponential (e ^ elem)
    pub fn exp(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Exp, |x| x.exp()) 
    }

    /// Element wise natural log (ln(elem))
    pub fn ln(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Ln, |x| x.ln()) 
    }

    /// Element wise square root (sqrt(elem))
    pub fn sqrt(&self) -> TensorResult<Self> { 
        self.unary_with(UnaryOp::Sqrt, |x| x.sqrt()) 
    }

    /// Element wise sin (sin(elem))
    pub fn sin(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Sin, |x| x.sin()) 
    }

    /// Element wise cos (cos(elem))
    pub fn cos(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Cos, |x| x.cos()) 
    }

    /// Element wise tanh (tanh(elem))
    pub fn tanh(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Tanh, |x| x.tanh()) 
    }

    /// Element wise floor
    pub fn floor(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Floor, |x| x.floor()) 
    }

    /// Element wise ceil
    pub fn ceil(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Ceil, |x| x.ceil()) 
    }
    
    /// Element wise reciprocal
    pub fn recip(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Recip, |x| T::one() / x) 
    }

    /// Element wise sigmoid 
    pub fn sigmoid(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Sigmoid, |x| T::one() / (T::one() + (-x).exp()))
    }

    /// GELU using fast Tanh approximation
    pub fn gelu(&self) -> TensorResult<Self> {
        self.unary_with(UnaryOp::Gelu, |x| {
            let c = T::from_f64(0.7978845608028654);
            T::from_f64(0.5) * x * (T::one() + (c * (x + (T::from_f64(0.044715) * x * x * x))).tanh())
        })
    }

    /// Tanhshrink
    /// x - tanh(x)
    pub fn tanhshrink(&self) -> TensorResult<Self> { self.sub(&self.tanh()?)}


    /// Hardsigmoid
    /// clamp((x + 1)/2, 0, 1)
    pub fn hardsigmoid(&self) -> TensorResult<Self> { self.add(&self.ones_like().mul_scalar(T::from_f64(3.0))?)?.div_scalar(T::from_f64(6.0))?.clamp(T::zero(), T::one())}

    /// Hardtanh
    /// clamp(x,min,max)
    pub fn hardtanh(&self,min:T,max:T) -> TensorResult<Self>{self.clamp(min,max)}


    /// Hardshrink
    /// x < -lambda ? x :(x > lambda ? x: 0) 
    pub fn hardshrink(&self,lambda:T) -> TensorResult<Self> { 
       self.map(|x| if x.abs() > lambda { x }else{T::zero()}) 
    }

    /// Silu/Swish     
    /// x * sigmoid(x)
    pub fn silu(&self) -> TensorResult<Self> {self.mul(&self.sigmoid()?)}
    pub fn swish(&self) -> TensorResult<Self> {self.silu()}

    /// SELU
    /// λ * (x > 0 ? x : α(exp(x)-1))
    pub fn selu(&self,lambda:T,alpha:T) -> TensorResult<Self>{
        self.map(|x| if x > T::zero() { lambda * x } else { lambda * alpha * (x.exp() - T::one()) })
    }

    /// Softplus
    /// ln(1 + e^x)
    pub fn softplus(&self) -> TensorResult<Self>{Ok(self.ones_like().add(&self.exp()?).ln()?)}

    /// Softsign
    /// ln(1 + e^x)
    pub fn softsign(&self) -> TensorResult<Self>{ self.div(&self.ones_like().add(&self.abs()?)) }   

    /// Mish
    /// x * tanh(softplus(x))
    pub fn mish(&self) -> TensorResult<Self> { self.mul(&self.softplus()?.tanh()?)}

    /// Elu
    /// if x > 0 ? x : alpha * (e^x - 1)
    pub fn elu(&self,alpha:T) -> TensorResult<Self>{ self.map(|x| if x > T::zero() { x } else { alpha * (x.exp() - T::one()) })}

    /// Heavside
    /// if x >= 0 ? 1 : 0
    pub fn heavside(&self) -> TensorResult<Self>{ self.map(|x| if x >= T::zero() { T::one() } else { T::zero() })}

    /// Leaky Relu
    pub fn lrelu(&self, alpha: T) -> TensorResult<Self> { self.unary_with(UnaryOp::Relu, |x| if x > T::zero() { x } else { alpha * x })}

    /// Element wise power using two arrays A(a1,a2,..an) and B(b1,b2,..bn)  -> C(a1^b1,a2^b2,..an^bn)
    pub fn pow(&self, rhs: &Self) -> TensorResult<Self> { self.zip_with(rhs, BinaryOp::Pow, |a, b| a.powf(b)) }

    /// Element wise power using floating point exponent
    pub fn powf(&self, e: T) -> TensorResult<Self> { self.scalar_op(e, BinaryOp::Pow, |a, b| a.powf(b)) }

    /// Element wise power using integer exponent
    pub fn powi32(&self, n: i32) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }
    pub fn powi64(&self, n: i64) -> TensorResult<Self> { self.powf(T::from_f64(n as f64)) }

    /// Element wise sign of each comp in vector
    pub fn sign(&self) -> TensorResult<Self> { self.map(T::sign) }
    



}

macro_rules! impl_bin_ops {
    ($tr:ident, $m:ident) => {
        impl<T: Element> $tr<&Tensor<T>> for &Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: &Tensor<T>) -> Tensor<T> { Tensor::$m(self, rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
        impl<T: Element> $tr<Tensor<T>> for Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: Tensor<T>) -> Tensor<T> { Tensor::$m(&self, &rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
        impl<T: Element> $tr<&Tensor<T>> for Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: &Tensor<T>) -> Tensor<T> { Tensor::$m(&self, rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
        impl<T: Element> $tr<Tensor<T>> for &Tensor<T> {
            type Output = Tensor<T>;
            fn $m(self, rhs: Tensor<T>) -> Tensor<T> { Tensor::$m(self, &rhs).expect(concat!("Tensor ", stringify!($m), " failed")) }
        }
    };
}
impl_bin_ops!(Add, add);
impl_bin_ops!(Sub, sub);
impl_bin_ops!(Mul, mul);
impl_bin_ops!(Div, div);

macro_rules! impl_scalar_ops {
    ($t:ty) => {
        impl Add<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }
        impl Sub<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }
        impl Mul<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }
        impl Div<$t> for &Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }
        impl Add<$t> for Tensor<$t> { type Output = Tensor<$t>; fn add(self, v: $t) -> Tensor<$t> { self.add_scalar(v).unwrap() } }
        impl Sub<$t> for Tensor<$t> { type Output = Tensor<$t>; fn sub(self, v: $t) -> Tensor<$t> { self.sub_scalar(v).unwrap() } }
        impl Mul<$t> for Tensor<$t> { type Output = Tensor<$t>; fn mul(self, v: $t) -> Tensor<$t> { self.mul_scalar(v).unwrap() } }
        impl Div<$t> for Tensor<$t> { type Output = Tensor<$t>; fn div(self, v: $t) -> Tensor<$t> { self.div_scalar(v).unwrap() } }
    };
}
impl_scalar_ops!(f32);
impl_scalar_ops!(f64);
impl_scalar_ops!(i32);
impl_scalar_ops!(i64);

impl<T: Element> Neg for &Tensor<T> {
    type Output = Tensor<T>;
    fn neg(self) -> Tensor<T> { Tensor::neg(self).expect("Tensor neg failed") }
}

impl<T: Element> Neg for Tensor<T> {
    type Output = Tensor<T>;
    fn neg(self) -> Tensor<T> { Tensor::neg(&self).expect("Tensor neg failed") }
}
```

### `src/ops_linalg.rs`

- 27,116 bytes; 525 lines; SHA-256 `7c92d86796baa3aed4a4927a8277b8587bd63b821b55f11befcf1a34543bff0a`.

```rust
use std::f32;

#[allow(non_snake_case,non_camel_case_types,dead_code)]
use crate::dtype::{Element, Float};
use crate::error::{TensorResult, TensorError};
#[cfg(feature = "cuda")]
use crate::layout::normalize_dim;
use crate::layout::{broadcast_shapes, Layout};
use crate::par;
use crate::storage::Storage;
use crate::tensor::Tensor;

impl<T: Element> Tensor<T> {

    /// Convolve NCHW input with OIHW filters. CPU work is parallelized across
    /// output elements. CUDA currently uses the tensor library's host fallback.
    pub fn conv2d(&self, weight: &Self, bias: Option<&Self>, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {
        self.same_device(weight)?;
        if let Some(b) = bias { self.same_device(b)?; }
        if self.ndim() != 4 || weight.ndim() != 4 || stride.0 == 0 || stride.1 == 0 {
            return Err(TensorError::InvalidShape("conv2d expects NCHW input, OIHW weights, and positive strides".into()));
        }
        let (n, c, h, w) = (self.shape()[0], self.shape()[1], self.shape()[2], self.shape()[3]);
        let (oc, wc, kh, kw) = (weight.shape()[0], weight.shape()[1], weight.shape()[2], weight.shape()[3]);
        if c != wc { return Err(TensorError::ShapeMismatch { op: "conv2d channels", lhs: self.shape().to_vec(), rhs: weight.shape().to_vec() }); }
        if kh == 0 || kw == 0 || h + 2 * padding.0 < kh || w + 2 * padding.1 < kw {
            return Err(TensorError::InvalidShape("conv2d kernel does not fit the padded input".into()));
        }
        if let Some(b) = bias { if b.numel() != oc { return Err(TensorError::ShapeMismatch { op: "conv2d bias", lhs: vec![oc], rhs: b.shape().to_vec() }); } }
        let (oh, ow) = ((h + 2 * padding.0 - kh) / stride.0 + 1, (w + 2 * padding.1 - kw) / stride.1 + 1);
        self.via_host(|x| {
            let xv = x.compact()?.to_vec()?;
            let wv = weight.cpu()?.compact()?.to_vec()?;
            let bv = bias.map(|b| b.cpu()?.compact()?.to_vec()).transpose()?;
            let out = par::map_range(n * oc * oh * ow, |flat| {
                let ox = flat % ow;
                let oy = flat / ow % oh;
                let out_c = flat / (ow * oh) % oc;
                let batch = flat / (ow * oh * oc);
                let mut sum = bv.as_ref().map_or(T::zero(), |b| b[out_c]);
                for in_c in 0..c { for ky in 0..kh {
                    let iy = oy as isize * stride.0 as isize + ky as isize - padding.0 as isize;
                    if iy < 0 || iy >= h as isize { continue; }
                    for kx in 0..kw {
                        let ix = ox as isize * stride.1 as isize + kx as isize - padding.1 as isize;
                        if ix < 0 || ix >= w as isize { continue; }
                        sum += xv[((batch * c + in_c) * h + iy as usize) * w + ix as usize]
                            * wv[((out_c * c + in_c) * kh + ky) * kw + kx];
                    }
                }}
                sum
            });
            Tensor::from_vec(out, &[n, oc, oh, ow])
        })
    }

    /// Return gradients for input, OIHW filters, and broadcast bias of a
    /// convolution. The bias gradient has shape `[1, out_channels, 1, 1]`.
    pub fn conv2d_backward(&self, weight: &Self, output_gradient: &Self, stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Self, Self)> {
        self.same_device(weight)?;
        self.same_device(output_gradient)?;
        if self.ndim() != 4 || weight.ndim() != 4 || output_gradient.ndim() != 4 || stride.0 == 0 || stride.1 == 0 {
            return Err(TensorError::InvalidShape("conv2d_backward expects rank-four tensors and positive strides".into()));
        }
        let (n, c, h, w) = (self.shape()[0], self.shape()[1], self.shape()[2], self.shape()[3]);
        let (oc, wc, kh, kw) = (weight.shape()[0], weight.shape()[1], weight.shape()[2], weight.shape()[3]);
        if c != wc || h + 2 * padding.0 < kh || w + 2 * padding.1 < kw {
            return Err(TensorError::ShapeMismatch { op: "conv2d_backward", lhs: self.shape().to_vec(), rhs: weight.shape().to_vec() });
        }
        let (oh, ow) = ((h + 2 * padding.0 - kh) / stride.0 + 1, (w + 2 * padding.1 - kw) / stride.1 + 1);
        if output_gradient.shape() != [n, oc, oh, ow] {
            return Err(TensorError::ShapeMismatch { op: "conv2d_backward gradient", lhs: vec![n, oc, oh, ow], rhs: output_gradient.shape().to_vec() });
        }
        let xv = self.cpu()?.compact()?.to_vec()?;
        let wv = weight.cpu()?.compact()?.to_vec()?;
        let gv = output_gradient.cpu()?.compact()?.to_vec()?;
        let dx = par::map_range(n * c * h * w, |flat| {
            let ix = flat % w;
            let iy = flat / w % h;
            let in_c = flat / (w * h) % c;
            let batch = flat / (w * h * c);
            let mut sum = T::zero();
            for out_c in 0..oc { for ky in 0..kh {
                let oy_num = iy as isize + padding.0 as isize - ky as isize;
                if oy_num < 0 || oy_num as usize % stride.0 != 0 { continue; }
                let oy = oy_num as usize / stride.0;
                if oy >= oh { continue; }
                for kx in 0..kw {
                    let ox_num = ix as isize + padding.1 as isize - kx as isize;
                    if ox_num < 0 || ox_num as usize % stride.1 != 0 { continue; }
                    let ox = ox_num as usize / stride.1;
                    if ox < ow { sum += gv[((batch * oc + out_c) * oh + oy) * ow + ox] * wv[((out_c * c + in_c) * kh + ky) * kw + kx]; }
                }
            }}
            sum
        });
        let dw = par::map_range(oc * c * kh * kw, |flat| {
            let kx = flat % kw;
            let ky = flat / kw % kh;
            let in_c = flat / (kw * kh) % c;
            let out_c = flat / (kw * kh * c);
            let mut sum = T::zero();
            for batch in 0..n { for oy in 0..oh {
                let iy = oy as isize * stride.0 as isize + ky as isize - padding.0 as isize;
                if iy < 0 || iy >= h as isize { continue; }
                for ox in 0..ow {
                    let ix = ox as isize * stride.1 as isize + kx as isize - padding.1 as isize;
                    if ix >= 0 && ix < w as isize {
                        sum += xv[((batch * c + in_c) * h + iy as usize) * w + ix as usize] * gv[((batch * oc + out_c) * oh + oy) * ow + ox];
                    }
                }
            }}
            sum
        });
        let db = par::map_range(oc, |out_c| {
            let mut sum = T::zero();
            for batch in 0..n { for oy in 0..oh { for ox in 0..ow { sum += gv[((batch * oc + out_c) * oh + oy) * ow + ox]; }}}
            sum
        });
        Ok((
            Tensor::from_vec(dx, &[n, c, h, w])?.to_device(self.device())?,
            Tensor::from_vec(dw, &[oc, c, kh, kw])?.to_device(self.device())?,
            Tensor::from_vec(db, &[1, oc, 1, 1])?.to_device(self.device())?,
        ))
    }

    /// Max pool over NCHW spatial dimensions. Returned indices are absolute
    /// flattened input positions for use by `max_pool2d_backward`.
    pub fn max_pool2d_with_indices(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(Self, Tensor<i64>)> {
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        let x = self.cpu()?.compact()?.to_vec()?;
        let pairs = par::map_range(n * c * oh * ow, |flat| {
            let (ox, oy, ch, batch) = (flat % ow, flat / ow % oh, flat / (ow * oh) % c, flat / (ow * oh * c));
            let (mut max, mut winner) = (T::lowest(), -1i64);
            for ky in 0..kernel.0 { for kx in 0..kernel.1 {
                let (iy, ix) = (oy as isize * stride.0 as isize + ky as isize - padding.0 as isize, ox as isize * stride.1 as isize + kx as isize - padding.1 as isize);
                if iy < 0 || iy >= h as isize || ix < 0 || ix >= w as isize { continue; }
                let i = ((batch * c + ch) * h + iy as usize) * w + ix as usize;
                if winner < 0 || x[i] > max { max = x[i]; winner = i as i64; }
            }}
            (max, winner)
        });
        let values = pairs.iter().map(|x| x.0).collect();
        let indices = pairs.into_iter().map(|x| x.1).collect();
        Ok((Tensor::from_vec(values, &[n, c, oh, ow])?.to_device(self.device())?, Tensor::from_vec(indices, &[n, c, oh, ow])?.to_device(self.device())?))
    }

    /// Backpropagate gradients through max pooling, accumulating overlapping
    /// window contributions at each winning input position.
    pub fn max_pool2d_backward(&self, indices: &Tensor<i64>, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<Self> {
        self.same_device(output_gradient)?;
        if indices.device() != self.device() { return Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: indices.device() }); }
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        if indices.shape() != [n, c, oh, ow] || output_gradient.shape() != [n, c, oh, ow] {
            return Err(TensorError::ShapeMismatch { op: "max_pool2d_backward", lhs: vec![n, c, oh, ow], rhs: output_gradient.shape().to_vec() });
        }
        let winners = indices.cpu()?.to_vec()?;
        let grads = output_gradient.cpu()?.compact()?.to_vec()?;
        let dx = par::map_range(n * c * h * w, |i| {
            let mut sum = T::zero();
            for (j, &winner) in winners.iter().enumerate() { if winner == i as i64 { sum += grads[j]; } }
            sum
        });
        Tensor::from_vec(dx, &[n, c, h, w])?.to_device(self.device())
    }

    /// Average pool over NCHW spatial dimensions.
    pub fn avg_pool2d(&self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        let x = self.cpu()?.compact()?.to_vec()?;
        let out = par::map_range(n * c * oh * ow, |flat| {
            let (ox, oy, ch, batch) = (flat % ow, flat / ow % oh, flat / (ow * oh) % c, flat / (ow * oh * c));
            let (mut sum, mut count) = (T::zero(), 0usize);
            for ky in 0..kernel.0 { for kx in 0..kernel.1 {
                let (iy, ix) = (oy as isize * stride.0 as isize + ky as isize - padding.0 as isize, ox as isize * stride.1 as isize + kx as isize - padding.1 as isize);
                if iy < 0 || iy >= h as isize || ix < 0 || ix >= w as isize { continue; }
                sum += x[((batch * c + ch) * h + iy as usize) * w + ix as usize];
                count += 1;
            }}
            let divisor = if count_include_pad { kernel.0 * kernel.1 } else { count.max(1) };
            sum / T::from_f64(divisor as f64)
        });
        Tensor::from_vec(out, &[n, c, oh, ow])?.to_device(self.device())
    }

    /// Average-pool backward pass, preserving overlap accumulation.
    pub fn avg_pool2d_backward(&self, output_gradient: &Self, kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize), count_include_pad: bool) -> TensorResult<Self> where T: Float {
        self.same_device(output_gradient)?;
        let (n, c, h, w, oh, ow) = pool2d_shape(self.shape(), kernel, stride, padding)?;
        if output_gradient.shape() != [n, c, oh, ow] {
            return Err(TensorError::ShapeMismatch { op: "avg_pool2d_backward", lhs: vec![n, c, oh, ow], rhs: output_gradient.shape().to_vec() });
        }
        let grads = output_gradient.cpu()?.compact()?.to_vec()?;
        let dx = par::map_range(n * c * h * w, |flat| {
            let ix = flat % w;
            let iy = flat / w % h;
            let ch = flat / (w * h) % c;
            let batch = flat / (w * h * c);
            let mut sum = T::zero();
            for oy in 0..oh { for ox in 0..ow {
                let y0 = oy as isize * stride.0 as isize - padding.0 as isize;
                let x0 = ox as isize * stride.1 as isize - padding.1 as isize;
                if (iy as isize) < y0 || iy as isize >= y0 + kernel.0 as isize || (ix as isize) < x0 || ix as isize >= x0 + kernel.1 as isize { continue; }
                let valid_h = (0..kernel.0).filter(|&ky| y0 + (ky as isize) >= 0 && y0 + (ky as isize) < h as isize).count();
                let valid_w = (0..kernel.1).filter(|&kx| x0 + (kx as isize) >= 0 && x0 + (kx as isize) < w as isize).count();
                let divisor = if count_include_pad { kernel.0 * kernel.1 } else { (valid_h * valid_w).max(1) };
                sum += grads[((batch * c + ch) * oh + oy) * ow + ox] / T::from_f64(divisor as f64);
            }}
            sum
        });
        Tensor::from_vec(dx, &[n, c, h, w])?.to_device(self.device())
    }

    /// Matrix multiplication 
    pub fn matmul(&self, rhs: &Self) -> TensorResult<Self> {
        self.same_device(rhs)?;
        if self.ndim() == 0 || rhs.ndim() == 0 { return Err(TensorError::InvalidShape("Matrix multiplication requires atleast 1D operands".into()));}
        let (sa, sb) = (self.ndim() == 1, rhs.ndim() == 1);
        // Since A(p,) B(p,) so to get output as 1x1 we unsqueeze them at diff dims so A(1,p) and B(p,1)  -> C(1,1)
        let a = if sa { self.unsqueeze(0)? } else { self.clone() };
        let b = if sb { rhs.unsqueeze(1)? } else { rhs.clone() };
        let (na, nb) = (a.ndim(), b.ndim());
        let (shape_a,shape_b) = (a.shape(),b.shape());
        let (m, k1) = (shape_a[na - 2], shape_a[na - 1]);
        let (k2, n) = (shape_b[nb - 2], shape_b[nb - 1]);
        if k1 != k2 { return Err(TensorError::ShapeMismatch { op: "Matmul", lhs: self.shape().to_vec(), rhs: rhs.shape().to_vec() });}
        let ret_shape = broadcast_shapes(&a.shape()[..na - 2], &b.shape()[..nb - 2])?; // Allocate a larger dim tensor exclusive of the two dims involved in matmul
        let out = match (&*a.storage, &*b.storage) {
            (Storage::Cpu(_), Storage::Cpu(_)) => cpu_matmul(&a, &b, &ret_shape, m, k1, n)?,
            #[cfg(feature = "cuda")]
            _ => crate::cuda::matmul(&a, &b, &ret_shape, m, k1, n)?,
        };
        let mut final_shape = ret_shape;
        if !sa { final_shape.push(m); }
        if !sb { final_shape.push(n); }
        out.reshape(&final_shape.iter().map(|x| *x as isize).collect::<Vec<isize>>())
    }
    
    pub fn dot(&self, rhs: &Self) -> TensorResult<Self> {
        if self.shape().last() != rhs.shape().last() || self.ndim() == 0 { return Err(TensorError::ShapeMismatch { op: "Dot", lhs: self.shape().to_vec(), rhs: rhs.shape().to_vec() });}
        self.mul(rhs)?.sum(-1, false)
    }

    /// Cross product of 3 vectors along the last dim (batch dims broadcast).
    /// Here the 3 vectors mean the last dim needs to have 3 elems
    // Generated by AI
    pub fn cross(&self, rhs: &Self) -> TensorResult<Self> {
        if self.shape().last() != Some(&3) || rhs.shape().last() != Some(&3) { return Err(TensorError::ShapeMismatch { op: "Cross", lhs: self.shape().to_vec(), rhs: rhs.shape().to_vec() });}
        let (a0, a1, a2) = (self.select(-1, 0)?, self.select(-1, 1)?, self.select(-1, 2)?);
        let (b0, b1, b2) = (rhs.select(-1, 0)?, rhs.select(-1, 1)?, rhs.select(-1, 2)?);
        let c0 = a1.mul(&b2)?.sub(&a2.mul(&b1)?)?;
        let c1 = a2.mul(&b0)?.sub(&a0.mul(&b2)?)?;
        let c2 = a0.mul(&b1)?.sub(&a1.mul(&b0)?)?;
        Tensor::stack(&[&c0, &c1, &c2], -1)
    }

    pub fn outer(&self, rhs: &Self) -> TensorResult<Self> {
        if self.ndim() != 1 || rhs.ndim() != 1 { return Err(TensorError::InvalidShape("Outer expects 1D tensors".into()));}
        self.unsqueeze(1)?.mul(&rhs.unsqueeze(0)?)
    }

    /// Used to convert 1D Tensor to 2D diagonal Tensor. eg: [1,2,4,5] -> [[1,0,0,0],[0,2,0,0],[0,0,4,0],[0,0,0,5]]
    /// Used to convert 2D Tensor to 1D Tensor by taking diagonal elems and converting them into single 1D. eg:  [[1,4,5,2],[9,2,20,13],[0,0,4,0],[9,4,5,5]] -> [1,2,4,5]
    pub fn diag(&self) -> TensorResult<Self> {
        self.via_host(|t| match t.ndim() {
            1 => {
                let n = t.numel();
                let v = t.to_vec()?;
                Ok(Tensor::from_fn(&[n, n], |ix| if ix[0] == ix[1] { v[ix[0]] } else { T::zero() }))
            }
            2 => {
                let n = t.shape()[0].min(t.shape()[1]);
                let d: Vec<T> = (0..n).map(|i| t.get(&[i, i])).collect::<TensorResult<_>>()?;
                Tensor::from_vec(d, &[n])
            }
            _ => Err(TensorError::InvalidShape("Diag expects 1D or 2D".into())),
        })
    }
    /// Get trace of a vector
    pub fn trace(&self) -> TensorResult<T> { 
        self.diag()?.sum_all() 
    }
}

/// Interior use function generated completely by AI 
fn pool2d_shape(shape: &[usize], kernel: (usize, usize), stride: (usize, usize), padding: (usize, usize)) -> TensorResult<(usize, usize, usize, usize, usize, usize)> {
    if shape.len() != 4 || kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 {
        return Err(TensorError::InvalidShape("pool2d expects NCHW rank-four input and positive kernel/stride".into()));
    }
    let (n, c, h, w) = (shape[0], shape[1], shape[2], shape[3]);
    if h + 2 * padding.0 < kernel.0 || w + 2 * padding.1 < kernel.1 {
        return Err(TensorError::InvalidShape("pool2d kernel does not fit padded input".into()));
    }
    let oh = (h + 2 * padding.0 - kernel.0) / stride.0 + 1;
    let ow = (w + 2 * padding.1 - kernel.1) / stride.1 + 1;
    Ok((n, c, h, w, oh, ow))
}

fn cpu_matmul<T: Element>(a: &Tensor<T>, b: &Tensor<T>, batch: &[usize], m: usize, k: usize, n: usize) -> TensorResult<Tensor<T>> {
    let (na, nb) = (a.ndim(), b.ndim());
    
    let b = if b.strides()[nb - 1] != 1 && n > 1 { b.compact()? } else { b.clone() };
    let nb = b.ndim();

    let batch_offsets = |t: &Tensor<T>, nd: usize| -> TensorResult<Vec<usize>> {
        let l = Layout::new(t.shape()[..nd - 2].to_vec(), t.strides()[..nd - 2].to_vec(), t.offset())?;
        Ok(l.broadcast_to(batch)?.offsets().collect())
    };
    let a_offs = batch_offsets(a, na)?;
    let b_offs = batch_offsets(&b, nb)?;
    let (a_rs, a_cs) = (a.strides()[na - 2], a.strides()[na - 1]);
    let b_rs = b.strides()[nb - 2];
    let (sa, sb) = (a.storage.as_cpu().unwrap(), b.storage.as_cpu().unwrap());

    let total_batch: usize = batch.iter().product();
    let mut out = vec![T::zero(); total_batch * m * n];
    par::for_each_row(&mut out, n, k * n, |r, row| {
        let (bi, i) = (r / m, r % m);
        let (ao, bo) = (a_offs[bi] as isize, b_offs[bi] as isize);
        for p in 0..k {
            let aip = sa[(ao + i as isize * a_rs + p as isize * a_cs) as usize];
            let start = (bo + p as isize * b_rs) as usize;
            let brow = &sb[start..start + n];
            for j in 0..n {
                row[j] = row[j] + aip * brow[j];
            }
        }
    });
    let mut shape = batch.to_vec();
    shape.extend([m, n]);
    Tensor::from_vec(out, &shape)
}


/// Solve linear eqns using gauss jordan with resultant soln written to rhs and returns a determinant is soln is feasible
// Generated by AI
pub fn gauss_jordan<T: Float>(lhs: &mut [T], l_lhs: usize, rhs: &mut [T], l_rhs: usize) -> Option<T> {
    let mut det = T::one();
    let mut mx = T::zero();
    for v in lhs.iter() { let a = v.abs(); if a > mx { mx = a; } }
    let EPS = T::epsilon() * T::from_f64(l_lhs as f64) * mx;
    for c in 0..l_lhs {
        let mut p = c;
        for r in c + 1..l_lhs {
            if lhs[r * l_lhs + c].abs() > lhs[p * l_lhs + c].abs() { p = r; }
        }
        if lhs[p * l_lhs + c].abs() <= EPS { return None; }
        if p != c {
            for j in 0..l_lhs { lhs.swap(c * l_lhs + j, p * l_lhs + j); }
            for j in 0..l_rhs { rhs.swap(c * l_rhs + j, p * l_rhs + j); }
            det = -det;
        }
        let piv = lhs[c * l_lhs + c];
        det = det * piv;
        for j in 0..l_lhs { lhs[c * l_lhs + j] = lhs[c * l_lhs + j] / piv; }
        for j in 0..l_rhs { rhs[c * l_rhs + j] = rhs[c * l_rhs + j] / piv; }
        for r in 0..l_lhs {
            if r == c { continue; }
            let f = lhs[r * l_lhs + c];
            if f == T::zero() { continue; }
            for j in 0..l_lhs { lhs[r * l_lhs + j] = lhs[r * l_lhs + j] - f * lhs[c * l_lhs + j]; }
            for j in 0..l_rhs { rhs[r * l_rhs + j] = rhs[r * l_rhs + j] - f * rhs[c * l_rhs + j]; }
        }
    }
    Some(det)
}

impl<T: Float> Tensor<T> {

    /// Check if tensor is linear 
    pub fn is_linear_check(&self) -> TensorResult<usize> {
        if self.ndim() != 2 || self.shape()[1] != 1 { return Err(TensorError::InvalidShape(format!("Expected a linear Tensor, got {:?}", self.shape())));}
        Ok(self.shape()[0])
    }

    /// Check if tensor is square matrix
    pub fn is_square_check(&self) -> TensorResult<usize> {
        if self.ndim() != 2 || self.shape()[0] != self.shape()[1] { return Err(TensorError::InvalidShape(format!("Expected a square matrix, got {:?}", self.shape())));}
        Ok(self.shape()[0])
    }

    /// Check if tensor is cubic
    pub fn is_cubic_check(&self) -> TensorResult<usize>{
        if self.ndim() != 3 || (self.shape()[0] != self.shape()[1] || self.shape()[1] != self.shape()[2]) { return Err(TensorError::InvalidShape(format!("Expected a cubic matrix, got {:?}", self.shape())));}
        Ok(self.shape()[0])
    }

    /// Check if tensor is nthbic (Same size accross all n dims) 
    pub fn is_nthbic_check(&self) -> TensorResult<usize>{
        let shp = self.shape();
        if shp.windows(2).any(|x| {x[0] != x[1]}) { return Err(TensorError::InvalidShape(format!("Expected a nthbic Tensor, got {:?}", shp)));}
        Ok(shp[0])
    }

    /// Is tensor linear?
    pub fn is_linear(&self) -> bool {
        self.ndim() == 2 && self.shape()[1] == 1
    }

    /// Is tensor square?
    pub fn is_square(&self) -> bool{
        self.ndim() == 2 && self.shape()[0] == self.shape()[1]
    }

    /// Is tensor cubic?
    pub fn is_cubic(&self) -> bool{
        self.ndim() == 3 && (self.shape()[0] == self.shape()[1] && self.shape()[1] == self.shape()[2])
    }

    /// Is tensor nthbic?
    pub fn is_nthbic(&self) -> bool{
        self.shape().windows(2).all(|x| {x[0] == x[1]})
    }

    /// Solve for X in AX = B using gauss_jordan 
    pub fn solve(&self, b: &Self) -> TensorResult<Self> {
        self.same_device(b)?;
        let n = self.is_square_check()?;
        let vec_rhs = b.ndim() == 1;
        let b2 = if vec_rhs { b.unsqueeze(1)? } else { b.clone() };
        if b2.ndim() != 2 || b2.shape()[0] != n { return Err(TensorError::ShapeMismatch { op: "solve", lhs: self.shape().to_vec(), rhs: b.shape().to_vec() });}
        let m = b2.shape()[1];
        let mut av = self.to_vec()?;
        let mut bv = b2.to_vec()?;
        gauss_jordan(&mut av, n, &mut bv, m).ok_or_else(|| TensorError::Unsupported("Matrix is singular".into()))?;
        let x = Tensor::from_vec(bv, &[n, m])?.to_device(self.device())?;
        if vec_rhs { x.squeeze(1) } else { Ok(x) }
    }

    /// Computes the inverse of Tensor using [A|I] -> [I|A^-1]
    pub fn inv(&self) -> TensorResult<Self> {
        let n = self.is_square_check()?;
        self.solve(&Tensor::<T>::eye(n).to_device(self.device())?)
    }

    /// Compute determinant of the matrix
    pub fn det(&self) -> TensorResult<T> {
        let n = self.is_square_check()?;
        let mut av = self.to_vec()?;
        Ok(gauss_jordan(&mut av, n, &mut vec![], 0).unwrap_or_else(T::zero))
    }
    
    /// Computes nth degree normal of Tensor
    /// 1st degree -> sum(|xi|) 
    /// 2nd degree -> (sum(|xi|^2))^1/2
    /// nth degree -> (sum(|xi|^n))^1/n
    /// inf degree -> max(|xi|)
    // Inf degree, support for p to be f64,and optimisation branch p = 1 and 2 suggested by AI
    pub fn norm(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> {
        let a = self.abs()?;
        if p.abs() <= 0.01{ return Err(TensorError::Custom(format!("Norm of {} is too close to zero and wil lead to unstable exponentiation",p)))}
        if p.is_infinite() { a.max(dim, keepdim) }
        else if p == 1.0 { a.sum(dim, keepdim) }
        else if p == 2.0 { self.square()?.sum(dim, keepdim)?.sqrt() }
        else { a.powf(T::from_f64(p))?.sum(dim, keepdim)?.powf(T::from_f64(1.0 / p)) }
    }

    /// L2 norm along dim
    pub fn normalize(&self, dim: isize) -> TensorResult<Self> {
        let n = self.norm(2.0, dim, true)?.add_scalar(T::from_f64(1e-12))?;
        self.div(&n)
    }

    /// Cosine Similarity between two vectors
    pub fn cosine_similarity(&self, rhs: &Self, dim: isize) -> TensorResult<Self> {
        self.normalize(dim)?.mul(&rhs.normalize(dim)?)?.sum(dim, false)
    }

    /// Softmax of Tensor
    pub fn softmax(&self, dim: isize) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let e = self.sub(&self.max(dim, true)?)?.exp()?;
                e.div(&e.sum(dim, true)?)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::softmax(self, normalize_dim(dim, self.ndim())?),
        }
    }

    /// Log of sum of base e exponentials stabily 
    // Find the largest elem and then sub all the elems by this max and use it for so we avoid exponential growth
    pub fn logsumexp(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {
        let m = self.max(dim, true)?;
        // Convert log(e^n-1 + e^n + e^n+1) -> n + log(e^-1+ e^0 + e^1)
        let lse = self.sub(&m)?.exp()?.sum(dim, true)?.ln()?.add(&m)?;
        if keepdim { Ok(lse) } else { lse.squeeze(dim) }
    }

    /// Logsoftmax of Tensor
    pub fn log_softmax(&self, dim: isize) -> TensorResult<Self> {
        self.sub(&self.logsumexp(dim, true)?)
    }

    /// Normalize over the last dim(mean = 0,var = 1)
    pub fn layer_norm(&self, eps: T) -> TensorResult<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let (mean,var) = (self.mean(-1, true)?,self.var(-1, true, false)?);
                self.sub(&mean)?.div(&var.add_scalar(eps)?.sqrt()?)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::layer_norm(self, eps),
        }
    }
    
    /// Calculate the distance between two Tensors using p dim normalised distance
    pub fn pdim_dist(&self,other: Tensor<T>,p:f64,dim:isize,keepdim: bool) -> TensorResult<Self>{
        self.same_device(&other)?;
        self.sub(&other)?.norm(p, dim, keepdim)
    }

    /// Calculate the manhatten distance between two tensors
    pub fn manhatten(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{
        self.same_device(&other)?;
        self.sub(&other)?.norm(1.0, dim, true)   
    }

    /// Calculate the euclidean distance between two tensors
    pub fn euclidean(&self,other: Tensor<T>,dim:isize) -> TensorResult<Self>{
        self.same_device(&other)?;
        self.sub(&other)?.norm(2.0, dim, true)   
    }

}
```

### `src/ops_stats.rs`

- 14,052 bytes; 296 lines; SHA-256 `d51175dfceb632b6c201de441b3945e505a8465aa23ef6034e46107cc0d9a2b0`.

```rust
use Utilities::Utilities::Quartile;

use crate::dtype::{Element, Float};
use crate::error::{TensorResult, TensorError};
use crate::layout::normalize_dim;
use crate::par;
use crate::storage::Storage;
use crate::tensor::Tensor;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum ReduceOp { Sum, Max, Min }

/// Sort a Element array
fn sorted<T: Element + PartialOrd>(s: &[T]) -> Vec<T> {
    let mut v = s.to_vec();
    v.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    v
}

/// Normal percentile calculation
fn percentile_of<T: Element + PartialOrd>(s: &[T], p: f64) -> T {
    if s.is_empty() { return T::zero(); }
    let v = sorted(s);
    let rank = (p / 100.0).clamp(0.0, 1.0) * (v.len() - 1) as f64;
    let (lo, hi) = (rank.floor() as usize, rank.ceil() as usize);
    let frac = rank - lo as f64;
    T::from_f64(v[lo].to_f64() * (1.0 - frac) + v[hi].to_f64() * frac)
}

/// Calculate mode
fn mode_of<T: Element + PartialOrd>(s: &[T]) -> T {
    let v = sorted(s);
    if v.is_empty() { return T::zero(); }
    let (mut best, mut best_n, mut cur_n) = (v[0], 1_usize,1_usize);
    for i in 1..v.len() {
        cur_n = if v[i].partial_cmp(&v[i - 1]) == Some(std::cmp::Ordering::Equal) { cur_n + 1 } else { 1 };
        if cur_n > best_n { best_n = cur_n; best = v[i]; }
    }
    best
}

impl<T: Element + PartialOrd> Tensor<T> {

    /// Median along a dim
    pub fn median(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 50.0))) }
    /// Median of all elems
    pub fn median_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 50.0)) }
    /// Quartile of elems across dim
    pub fn quartile(&self,dim:isize,qtile: Quartile) -> TensorResult<Tensor<T>>{
        let pct = match qtile{
            Quartile::Q1 => 25,
            Quartile::Q2 => 50,
            Quartile::Q3 => 75,
            Quartile::Q(x) => x.clamp(0, 100)
        } as f64;
        self.percentile(pct, dim, true)
    }
    /// Quartile of all elems
    pub fn quartile_all(&self,qtile: Quartile) -> TensorResult<T>{
        let pct = match qtile{
            Quartile::Q1 => 25,
            Quartile::Q2 => 50,
            Quartile::Q3 => 75,
            Quartile::Q(x) => x.clamp(0, 100)
        } as f64;
        self.percentile_all(pct)
    }


    /// 99% confidence interval across a dim
    pub fn p99(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 99.0))) }
    /// 95% confidence interval across a dim
    pub fn p95(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 95.0))) }
    /// 90% confidence interval across a dim
    pub fn p90(&self,  dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, 90.0))) }


    /// 99% confidence interval of all elems
    pub fn p99_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 99.0)) }
    /// 95% confidence interval of all elems
    pub fn p95_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 95.0)) }
    /// 90% confidence interval of all elems
    pub fn p90_all(&self) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, 90.0)) }

    /// Percentile along a dim
    pub fn percentile(&self, p: f64, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| percentile_of(s, p))) }
    /// Percentile of all elems
    pub fn percentile_all(&self, p: f64) -> TensorResult<T> { Ok(percentile_of(&self.host_data()?, p)) }
    /// Mode along a dim
    pub fn mode(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {self.via_host(|t| t.reduce_with(dim, keepdim, mode_of))}
    /// Mode of all elems
    pub fn mode_all(&self) -> TensorResult<T> { Ok(mode_of(&self.host_data()?)) }
}


impl<T: Element> Tensor<T> {
    /// Reduction over dim with an arbitrary slice → value function
    // Generated by AI
    pub fn reduce_with<R: Element>(&self, dim: isize, keepdim: bool, f: impl Fn(&[T]) -> R + Sync + Send) -> TensorResult<Tensor<R>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        let data = self.movedim_last(d)?.host_data()?.into_owned();
        let mut out_shape = self.shape().to_vec();
        out_shape.remove(d);
        let outer: usize = out_shape.iter().product();
        let mut out = vec![R::zero(); outer];
        if n == 0 {
            out.iter_mut().for_each(|o| *o = f(&[]));
        } else {
            par::for_each_row(&mut out, 1, n, |i, r| r[0] = f(&data[i * n..(i + 1) * n]));
        }
        let t = Tensor::from_vec(out, &out_shape)?;
        let t = if R::CUDA_TYPE.is_some() { t.to_device(self.device())? } else { t };
        if keepdim { t.unsqueeze(d as isize) } else { Ok(t) }
    }

    /// Internal fn to apply sum,max and min
    fn reduce_op(&self, dim: isize, keepdim: bool, op: ReduceOp) -> TensorResult<Self> {

        match &*self.storage {
            Storage::Cpu(_) => {
                match op {
                    ReduceOp::Sum => self.reduce_with(dim, keepdim, |s| s.iter().fold(T::zero(), |a, &b| a + b)),
                    ReduceOp::Max => self.reduce_with(dim, keepdim, |s| s.iter().fold(T::lowest(), |a, &b| if b > a { b } else { a })),
                    ReduceOp::Min => self.reduce_with(dim, keepdim, |s| s.iter().fold(T::highest(), |a, &b| if b < a { b } else { a })),
                }
            },
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let d = normalize_dim(dim, self.ndim())?;
                crate::cuda::reduce(self, d, op, keepdim)
            }
        }
    }

    /// Sum over all elems over a dim
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn sum(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Sum) }

    /// Max elem over a dim in a Tensor
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn max(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Max) }

    /// Min elem over a dim in a Tensor
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn min(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.reduce_op(dim, keepdim, ReduceOp::Min) }

    /// Product over all elems over a dim
    /// The keepdim flag should be set to true for proper broadcasting(i.e set flag true if the resultant tensor will have ops done on it)
    pub fn prod(&self, dim: isize, keepdim: bool) -> TensorResult<Self> { self.via_host(|t| t.reduce_with(dim, keepdim, |s| s.iter().fold(T::one(), |a, &b| a * b))) }

    /// Sum over all elems
    pub fn sum_all(&self) -> TensorResult<T> { self.flatten()?.sum(0, false)?.item() }

    /// Max elem in all elems 
    pub fn max_all(&self) -> TensorResult<T> { self.flatten()?.max(0, false)?.item() }

    /// Min elem in all elems 
    pub fn min_all(&self) -> TensorResult<T> { self.flatten()?.min(0, false)?.item() }

    /// Product over all elems
    pub fn prod_all(&self) -> TensorResult<T> { self.flatten()?.prod(0, false)?.item() }

    /// Index of the max elem along dim
    pub fn argmax(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i64>> {
        self.reduce_with(dim, keepdim, |s| crate::par::argmax(s) as i64)
    }
    
    /// Index of the min elem along dim
    pub fn argmin(&self, dim: isize, keepdim: bool) -> TensorResult<Tensor<i64>> {
        self.reduce_with(dim, keepdim, |s| crate::par::argmin(s) as i64)
    }

    /// Mean of elems along dim
    pub fn mean(&self, dim: isize, keepdim: bool) -> TensorResult<Self> {
        let n = self.shape()[normalize_dim(dim, self.ndim())?];
        self.sum(dim, keepdim)?.div_scalar(T::from_f64(n as f64))
    }

    /// Mean of all elems
    pub fn mean_all(&self) -> TensorResult<T> { Ok(T::from_f64(self.sum_all()?.to_f64() / self.numel() as f64)) }

    /// Calculate range over dim 
    pub fn range(&self,dim:isize) -> TensorResult<Tensor<T>>{
        self.reduce_with(dim, true, |x| {
            let (mut mn,mut mx) = (T::highest(),T::lowest());
            x.iter().for_each(|k| {
                if *k > mx{ mx = *k; }
                if *k < mn{ mn = *k; }
            });
            mx - mn
        })
    }
    
    /// Calculate range over entire Tensor
    pub fn range_all(&self) -> TensorResult<T>{ 
        let (mut mn,mut mx) = (T::highest(),T::lowest());
        self.to_vec()?.iter().for_each(|x| {if x < &mn{ mn = *x;}if x > &mx{mx = *x;}});
        Ok(mx-mn)
    }

    /// Calculates IQR along a dim
    pub fn iqr(&self,dim: isize) -> TensorResult<Tensor<T>>{ self.quartile(dim, Quartile::Q3)?.sub(&self.quartile(dim, Quartile::Q1)?)}

    /// Calculates IQR across whole tensor
    pub fn iqr_all(&self) -> TensorResult<T>{Ok(self.quartile_all(Quartile::Q3)? - self.quartile_all(Quartile::Q1)?)}

}


impl<T: Float> Tensor<T> {

    /// Variance along dim
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn var(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> {
        let n = self.shape()[normalize_dim(dim, self.ndim())?];
        let denom = if is_sample { n.saturating_sub(1) } else { n }.max(1);
        let centered = self.sub(&self.mean(dim, true)?)?;
        centered.square()?.sum(dim, keepdim)?.div_scalar(T::from_f64(denom as f64))
    }

    /// Std Deviation along dim
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn std(&self, dim: isize, keepdim: bool, is_sample: bool) -> TensorResult<Self> { self.var(dim, keepdim, is_sample)?.sqrt() }

    /// Variance taken across Tensor
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn var_all(&self, is_sample: bool) -> TensorResult<T> { self.flatten()?.var(0, false, is_sample)?.item() }

    /// Std Deviation taken across Tensor
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn std_all(&self, is_sample: bool) -> TensorResult<T> { Ok(self.var_all(is_sample)?.sqrt()) }

    /// Coeff of variation along dim
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn coeff_of_var(&self,dim:isize,is_sample:bool) -> TensorResult<Tensor<T>>{ self.std(dim, true, is_sample)?.div(&self.mean(dim, true)?)?.mul_scalar(T::from_f64(100.0)) }

    /// Coeff of variation across Tensor
    /// is_sample flag to choose if data is sample or population
    /// Population = N, Sample = N - 1 for counts
    pub fn coeff_of_var_all(&self,is_sample:bool) -> TensorResult<T>{ Ok(self.std_all(is_sample)?.div(self.mean_all()?).mul(T::from_f64(100.0))) }

    /// Magnitude of Tensor
    pub fn mag(&self) -> TensorResult<T> { Ok(self.square()?.sum_all()?.sqrt()) }

    /// Covariance of two equally sized tensors
    /// COV(x,y) = sum((xi - X)(yi - Y)) / N - 1
    pub fn cov(&self, other: &Self) -> TensorResult<T> {
        if self.numel() != other.numel() { return Err(TensorError::ShapeMismatch { op: "cov", lhs: self.shape().to_vec(), rhs: other.shape().to_vec() });}
        let (a, b) = (self.flatten()?, other.flatten()?);
        let (ma, mb) = (a.mean_all()?, b.mean_all()?);
        let prod = a.sub_scalar(ma)?.mul(&b.sub_scalar(mb)?)?;
        Ok(T::from_f64(prod.sum_all()?.to_f64() / (a.numel().max(2) - 1) as f64))
    }

    /// Correlation coefficient
    /// r = COV(X,Y) / std(X).std(Y)
    pub fn pearson(&self, other: &Self) -> TensorResult<T> { Ok(T::from_f64(self.cov(other)?.to_f64() / (self.std_all(true)?.to_f64() * other.std_all(true)?.to_f64()))) }
    pub fn corr(&self, other: &Self) -> TensorResult<T> { self.pearson(other) }

    /// Create Covariance Matrix for 2D tensor
    /// COV_MATRIX = C^T . C / N - 1
    /// C is centered tensor along dim 0
    pub fn cov_matrix(&self) -> TensorResult<Self> {
        if self.ndim() != 2 { return Err(TensorError::InvalidShape("Covariance matrix works for only 2D tensors ".into()));}
        let n = self.shape()[0];
        let centered = self.sub(&self.mean(0, true)?)?;
        centered.t()?.matmul(&centered)?.div_scalar(T::from_f64((n.max(2) - 1) as f64))
    }
    /// Create Correlation Matrix for 2D tensor
    /// CORR_MATRIX = C^T . C / N - 1
    pub fn corrcoef(&self) -> TensorResult<Self> {
        let c = self.cov_matrix()?;
        let d_mod = c.diag()?.sqrt()?;
        c.div(&d_mod.unsqueeze(1)?.mul(&d_mod.unsqueeze(0)?)?)
    }
    pub fn corr_mat(&self) -> TensorResult<Self> { self.corrcoef()}
    
    /// Calculate skewness of Tensor
    pub fn skewness(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(3)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }

    /// Calculate skewness of Tensor along dim
    pub fn skewness_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(3)?.mean(dim, false) }

    /// Calculate kurtosis of Tensor along dim
    pub fn kurtosis_all(&self,is_sample: bool,dim:isize) -> TensorResult<Tensor<T>>{ self.sub(&self.mean(dim, true)?)?.div(&self.std(dim, true, is_sample)?)?.powi32(4)?.mean(dim, false) }
    
    /// Calculate kurtosis of Tensor
    pub fn kurtosis(&self) -> TensorResult<T>{ Ok(self.sub_scalar(self.mean_all()?)?.div_scalar(self.std_all(true)?)?.powi32(4)?.sum_all()?.div(T::from_f64(self.numel() as f64))) }

}
```

### `src/par.rs`

- 3,514 bytes; 97 lines; SHA-256 `7c36043d2e5b0c3a56e232027cf479cf0407b71953634a04268598ea63369f44`.

```rust
// File made using AI for faster tensor ops using rayon for parallel iterables
#[cfg(feature = "parallel")]
use rayon::prelude::*;

const MX_PARALLEL: usize = 1 << 15;

pub fn map_slice<A: Sync, R: Send>(src: &[A], f: impl Fn(&A) -> R + Sync + Send) -> Vec<R> {
    #[cfg(feature = "parallel")]
    if src.len() >= MX_PARALLEL {
        return src.par_iter().map(f).collect();
    }
    src.iter().map(f).collect()
}

/// Map integer positions without allocating a temporary index vector.
pub fn map_range<R: Send>(len: usize, f: impl Fn(usize) -> R + Sync + Send) -> Vec<R> {
    #[cfg(feature = "parallel")]
    if len >= MX_PARALLEL {
        return (0..len).into_par_iter().map(f).collect();
    }
    (0..len).map(f).collect()
}

pub fn zip_slices<A: Sync, B: Sync, R: Send>(a: &[A], b: &[B], f: impl Fn(&A, &B) -> R + Sync + Send) -> Vec<R> {
    #[cfg(feature = "parallel")]
    if a.len() >= MX_PARALLEL {
        return a.par_iter().zip(b.par_iter()).map(|(x, y)| f(x, y)).collect();
    }
    a.iter().zip(b.iter()).map(|(x, y)| f(x, y)).collect()
}

/// Run `f(row_index, row)` over `out.chunks_mut(row_len)`.
pub fn for_each_row<R: Send>(out: &mut [R], row_len: usize, work_per_row: usize, f: impl Fn(usize, &mut [R]) + Sync + Send) {
    if row_len == 0 {
        return;
    }
    #[cfg(feature = "parallel")]
    if (out.len() / row_len) * work_per_row >= MX_PARALLEL {
        out.par_chunks_mut(row_len).enumerate().for_each(|(i, r)| f(i, r));
        return;
    }
    out.chunks_mut(row_len).enumerate().for_each(|(i,r)| f(i, r));
}

pub fn reduce<T: Sync + Send + Copy, R: Send + Copy>(data: &[T], init: R, f: impl Fn(R, T) -> R + Sync + Send) -> R {
    data.iter().fold(init, |acc, &x| f(acc, x))
}

pub fn sort<T: Send + Ord>(data: &mut [T]) {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        data.par_sort();
        return;
    }
    data.sort();
}

pub fn reverse<T: Send>(data: &mut [T]) {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        data.reverse();
        return;
    }
    data.reverse();
}

pub fn sort_by<T: Send>(data: &mut [T], compare: impl Fn(&T, &T) -> std::cmp::Ordering + Sync + Send) {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        data.par_sort_by(compare);
        return;
    }
    data.sort_by(compare);
}


pub fn argmin<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        return data.par_chunks(MX_PARALLEL).enumerate().map(|(chunk_idx, chunk)| {
                let (local_min_idx, _) = chunk.iter().enumerate().min_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap();
                chunk_idx * MX_PARALLEL + local_min_idx
            }).min_by(|&a, &b| data[a].partial_cmp(&data[b]).unwrap()).unwrap();
    }
    data.iter().enumerate().min_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap().0
}

pub fn argmax<T: Sync + Send + Copy + PartialOrd>(data: &[T]) -> usize {
    #[cfg(feature = "parallel")]
    if data.len() >= MX_PARALLEL {
        return data.par_chunks(MX_PARALLEL).enumerate().map(|(chunk_idx, chunk)| {
                let (local_max_idx, _) = chunk.iter().enumerate().max_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap();
                chunk_idx * MX_PARALLEL + local_max_idx
            }).max_by(|&a, &b| data[a].partial_cmp(&data[b]).unwrap()).unwrap();
    }
    data.iter().enumerate().max_by(|(_, a), (_, b)| a.partial_cmp(b).unwrap()).unwrap().0
}
```

### `src/storage.rs`

- 1,071 bytes; 51 lines; SHA-256 `b83497b9bb4b0a7551c5e61b7b1a10c3a6aea37722fdf36e62ed20c003cffd23`.

```rust
use Utilities::device::Device::Device;
use crate::dtype::Element;

#[derive(Debug)]
pub enum Storage<T: Element> {
    Cpu(Vec<T>),
    #[cfg(feature = "cuda")]
    Cuda(crate::cuda::CudaStorage<T>),
}

impl<T: Element> Storage<T> {
    pub fn len(&self) -> usize {
        match self {
            Storage::Cpu(v) => v.len(),
            #[cfg(feature = "cuda")]
            Storage::Cuda(c) => c.len(),
        }
    }

    pub fn is_empty(&self) -> bool { self.len() == 0 }

    pub fn device(&self) -> Device {
        match self {
            Storage::Cpu(_) => Device::Cpu,
            #[cfg(feature = "cuda")]
            Storage::Cuda(c) => Device::Cuda(c.ordinal),
        }
    }

    pub fn as_cpu(&self) -> Option<&[T]> {
        match self {
            Storage::Cpu(v) => Some(v),
            #[cfg(feature = "cuda")]
            _ => None,
        }
    }

    pub fn as_ptr(&self) -> *const T {
        match self {
            Storage::Cpu(v) => v.as_ptr(),
            #[cfg(feature = "cuda")]
            _ => std::ptr::null(),
        }
    }





}

```

### `src/tensor.rs`

- 34,578 bytes; 798 lines; SHA-256 `ebbde922bd51206be07572b0c91a4ec717598cd1d2f449862b1f9e421ae10eae`.

```rust
use Utilities::device::Device::Device;
use crate::cuda::sort;
use crate::dtype::{Element, Float};
use crate::error::{Result, TensorError};
use crate::layout::{normalize_dim, normalize_dim_inclusive, Layout};
use crate::par;
use Utilities::random::Random::Rng;
use crate::storage::Storage;
use std::borrow::Cow;
use std::cmp::Ordering;
use std::sync::Arc;

#[derive(Clone)]
pub struct Tensor<T: Element> {
    pub storage: Arc<Storage<T>>,
    pub layout: Layout,
}

impl<T: Element> Tensor<T> {
    /// Build from own handled and created memeory and layout
    /// Warning! User needs to guarentee valid memory and layout is provided
    pub fn from_comp(storage: Storage<T>, layout: Layout) -> Self {
        Tensor { storage: Arc::new(storage), layout }
    }

    /// Build a Tensor from 1d Vec
    pub fn from_1d(data: Vec<T>) -> Result<Self>{
        let l = data.len();
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(&[l])))
    }


    /// Build a Tensor from 2d Vec
    pub fn from_2d(data: Vec<Vec<T>>) -> Result<Self>{
        let m = data.len();
        if m == 0 {
            return Err(TensorError::InvalidShape("Cannot build Tensor from empty array".to_string()))
        }
        let n = data[0].len();
        if data.iter().any(|r| r.len() != n) { return Err(TensorError::InvalidShape("Rows have diff lens".to_string())) }
        let data = data.into_iter().flatten().collect::<Vec<T>>();
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(&[m,n])))
    }

    /// Build a Tensor from 3d Vec
    pub fn from_3d(data: Vec<Vec<Vec<T>>>) -> Result<Self>{
        let x = data.len();
        if x == 0 {
            return Err(TensorError::InvalidShape("Cannot build Tensor from empty array".to_string()))
        }
        let y = data[0].len();
        if y == 0 {
            return Err(TensorError::InvalidShape("Cannot build Tensor from empty array".to_string()))
        }
        let z = data[0][0].len();
        if data.iter().any(|a| a.len() != y || a.iter().any(|b| b.len() != z)) { return Err(TensorError::InvalidShape("Inconsistent nested lens".to_string())) }
        let data = data.into_iter().flatten().collect::<Vec<Vec<T>>>().into_iter().flatten().collect::<Vec<T>>();
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(&[x,y,z])))
    }


    /// Build a Tensor from vec and shape
    pub fn from_vec(data: Vec<T>, shape: &[usize]) -> Result<Self> {
        let n: usize = shape.iter().product();
        if data.len() != n {
            return Err(TensorError::InvalidShape(format!("Insufficient elems: {} can't fill shape {:?}",data.len(), shape)));
        }
        Ok(Self::from_comp(Storage::Cpu(data), Layout::contiguous(shape)))
    }

    /// Create a scalar Tensor on Cpu
    pub fn scalar(v: T) -> Self {
        Self::from_comp(Storage::Cpu(vec![v]), Layout::contiguous(&[]))
    }

    pub fn downcast_f64(&self) -> Result<Vec<f64>>{
        Ok(self.to_vec()?.into_iter().map(T::to_f64).collect())
    }

    pub fn downcast_f32(&self) -> Result<Vec<f32>>{
        Ok(self.to_vec()?.into_iter().map(|x| x.to_f64() as f32).collect())
    }

    /// Create a new array filled with same elem on Cpu 
    pub fn fill(shape: &[usize], v: T) -> Self {
        let n = shape.iter().product();
        #[cfg(feature = "cuda")]
        if T::CUDA_TYPE.is_some() {
            use crate::cuda::CudaStorage;
 
            return Self::from_comp(
                Storage::Cuda(CudaStorage::from_host(&crate::cuda::fill(shape, v, 0).unwrap().to_vec().unwrap(),0).unwrap()),
                Layout::contiguous(shape)
            );
        }
        Self::from_comp(Storage::Cpu(vec![v; n]), Layout::contiguous(shape))
    }

    /// Create a new array filled with 0/0.0 on Cpu 
    pub fn zeros(shape: &[usize]) -> Self {Self::fill(shape, T::zero())}

    /// Create a new array filled with 1/1.0 on Cpu 
    pub fn ones(shape: &[usize]) -> Self { Self::fill(shape, T::one()) }

    /// Create a new array filled with 0/0.0 on the current tensor's device
    pub fn zeros_like(&self) -> Self { Self::zeros(self.shape()).on_device_unchecked(self.device()) }

    /// Create a new array filled with 1/1.0 on the current tensor's device
    pub fn ones_like(&self) -> Self { Self::ones(self.shape()).on_device_unchecked(self.device()) }

    /// Create a new array filled with same elem on the current tensor's device
    pub fn fill_like(&self, v: T) -> Self { Self::fill(self.shape(), v).on_device_unchecked(self.device()) }

    /// Program panics on failure, use only when guarenteed valid
    pub fn on_device_unchecked(self, dev: Device) -> Self { self.on(dev).expect(&format!("Failed to move tensor to {}",dev))}

    /// Create a Tensor from a range
    pub fn arange(start: T, end: T, step: T) -> Result<Self> {
        if step == T::zero() { return Err(TensorError::InvalidShape("Step canot be 0".into()));}
        #[cfg(feature = "cuda")]
        if T::CUDA_TYPE.is_some() { return crate::cuda::arange(start, end, step, 0);}
        let mut v = Vec::new();
        let mut x = start;
        while (step > T::zero() && x < end) || (step < T::zero() && x > end) {
            v.push(x);
            x += step;
        }
        let l = v.len();
        Self::from_vec(v, &[l])
    }

    /// Identity matrix
    pub fn eye(n: usize) -> Self {
        let mut v = vec![T::zero(); n * n];
        for i in 0..n { v[i * n + i] = T::one(); }
        Self::from_vec(v, &[n, n]).unwrap()
    }

    /// Build a tensor by calling fn on every multi-index
    // Made using AI
    pub fn from_fn(shape: &[usize], mut f: impl FnMut(&[usize]) -> T) -> Self {
        let n: usize = shape.iter().product();
        let mut idx = vec![0usize; shape.len()];
        let mut v = Vec::with_capacity(n);
        for _ in 0..n {
            v.push(f(&idx));
            for d in (0..shape.len()).rev() {
                idx[d] += 1;
                if idx[d] < shape[d] { break; }
                idx[d] = 0;
            }
        }
        Self::from_vec(v, shape).unwrap()
    }
}

impl<T: Float> Tensor<T> {

    /// Sort a tensor
    pub fn sort(&self) -> Result<Self> {
        let compare = |a: &T, b: &T| match (a.to_f64().is_nan(), b.to_f64().is_nan()) {
            (true, true) => std::cmp::Ordering::Equal,
            (true, false) => std::cmp::Ordering::Greater,
            (false, true) => std::cmp::Ordering::Less,
            (false, false) => a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal),
        };
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::sort_by(&mut values, compare);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::sort(self),
        }
    }

    /// Sort a tensor
    pub fn reverse(&self) -> Result<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::reverse(&mut values);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let mut values = self.to_vec()?;
                par::reverse(&mut values);
                Self::from_vec(values, &[self.numel()])?.to_device(Device::Cuda(0))
            }
        }
    }


    /// Sort a tensor in descending
    pub fn sort_desc(&self) -> Result<Self> {
        let compare = |a: &T, b: &T| match (a.to_f64().is_nan(), b.to_f64().is_nan()) {
            (true, true) => std::cmp::Ordering::Equal,
            (true, false) => std::cmp::Ordering::Less,
            (false, true) => std::cmp::Ordering::Greater,
            (false, false) => b.partial_cmp(a).unwrap_or(std::cmp::Ordering::Equal),
        };
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::sort_by(&mut values, compare);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::sort_desc(self),
        }
    }

    /// Sort using comparison fn
    pub fn sort_by(&self,compare: &fn(&T,&T) -> Ordering) -> Result<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut values = self.to_vec()?;
                par::sort_by(&mut values, compare);
                Self::from_vec(values, &[self.numel()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::sort_by(self, *compare),
        }
    }


    /// Create a n elem tensor on a range
    pub fn linspace(start: T, end: T, steps: usize) -> Self {
        let step = if steps > 1 { (end - start) / T::from_f64((steps - 1) as f64) } else { T::zero() };
        #[cfg(feature = "cuda")]
        if T::CUDA_TYPE.is_some() {
            return crate::cuda::arange(start, end + step, step, 0).unwrap();
        }
        let (st, ed) = (start.to_f64(), end.to_f64());
        let v: Vec<T> = (0..steps).map(|i| T::from_f64(st + (ed - st) *  if steps > 1 { i as f64 / (steps - 1) as f64 } else { 0.0 })).collect();
        Self::from_vec(v, &[steps]).unwrap()
    }
    
    /// Create a tensor sampled from unit Uniform distrib
    pub fn rand(shape: &[usize], rng: &mut Rng) -> Self {
        Self::from_vec((0..shape.iter().product()).map(|_| T::from_f64(rng.uniform())).collect(), shape).unwrap()
    }

    /// Create a tensor sampled from normal distrib
    pub fn randn(shape: &[usize], rng: &mut Rng) -> Self {
        Self::from_vec((0..shape.iter().product()).map(|_| T::from_f64(rng.normal())).collect(), shape).unwrap()
    }    
}

impl<T: Element> Tensor<T> {
    /// Get device
    pub fn device(&self) -> Device { self.storage.device() }
    /// Get device str
    pub fn device_str(&self) -> Option<&'static str> { T::CUDA_TYPE }
    /// Get dtype of elem the Tensor is holding
    pub fn dtype(&self) -> &'static str { T::NAME }
    /// Get shape of Tensor
    pub fn shape(&self) -> &[usize] { self.layout.shape() }
    /// Get strides of iterating over Tensor
    pub fn strides(&self) -> &[isize] { self.layout.strides() }
    /// Get memory offset of where Tensor is storred
    pub fn offset(&self) -> usize { self.layout.offset() }
    /// No of dimension of Tensor
    pub fn ndim(&self) -> usize { self.layout.ndim() }
    /// No of elems of Tensor
    pub fn numel(&self) -> usize { self.layout.numel() }
    /// Is tensor contigious
    pub fn is_contiguous(&self) -> bool { self.layout.is_contiguous() }
    /// Get layout of Tensor
    pub fn layout(&self) -> &Layout { &self.layout }
    /// Get layout of Storage 
    pub fn storage(&self) -> &Storage<T> { &self.storage }
    
    /// Get data on a host
    pub fn host_data(&self) -> Result<Cow<'_, [T]>> {
        match &*self.storage {
            Storage::Cpu(v) => {
                if self.layout.is_contiguous() {
                    let o = self.layout.offset();
                    Ok(Cow::Borrowed(&v[o..o + self.numel()]))
                } else {
                    Ok(Cow::Owned(self.layout.offsets().map(|o| v[o]).collect()))
                }
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(c) => {
                let v = c.to_host()?;
                Ok(Cow::Owned(self.layout.offsets().map(|o| v[o]).collect()))
            }
        }
    }

    /// Get vector of the data
    pub fn to_vec(&self) -> Result<Vec<T>> { 
        Ok(self.host_data()?.to_vec()) 
    }

    /// Returns the item in a Scalar or unit Tensor
    pub fn item(&self) -> Result<T> {
        if self.numel() != 1 { return Err(TensorError::InvalidShape(format!("Item needs 1 elem, tensor has {:?}", self.shape())));}
        Ok(self.host_data()?[0])
    }

    /// Index on an elem
    pub fn get(&self, index: &[usize]) -> Result<T> {
        if index.len() != self.ndim() || index.iter().zip(self.shape()).any(|(i, s)| i >= s) { return Err(TensorError::InvalidShape(format!("Index {:?} out of bounds for {:?}", index, self.shape())));}
        let mut t = self.clone();
        for (d, &i) in index.iter().enumerate().rev() {
            t = Tensor { storage: t.storage.clone(), layout: t.layout.select(d, i)? }; 
        }
        t.item()
    }

    /// Move Tensor to a device
    pub fn to_device(&self, dev: Device) -> Result<Self> {
        if self.device() == dev { return Ok(self.clone()); }
        let host = self.host_data()?.into_owned();
        match dev {
            Device::Cpu => Self::from_vec(host, self.shape()),
            Device::Cuda(_ordinal) => {
                #[cfg(feature = "cuda")]
                {
                    let c = crate::cuda::CudaStorage::from_host(&host, _ordinal)?;
                    Ok(Self::from_comp(Storage::Cuda(c), Layout::contiguous(self.shape())))
                }
                #[cfg(not(feature = "cuda"))]
                { Err(TensorError::Unsupported("Please enable cuda feature to move Tensor to Cuda device".into())) }
            }
        }
    }

    /// Same as to_device, moves Tensor to specified device
    pub fn on(&self,dev: Device) -> Result<Self>{
        self.to_device(dev)
    }
    
    /// Move Tensor to CPU
    pub fn cpu(&self) -> Result<Self> { 
        self.to_device(Device::Cpu) 
    }
    
    /// Move Tensor to a Cuda device
    pub fn cuda(&self, ordinal: usize) -> Result<Self> { 
        self.to_device(Device::Cuda(ordinal)) 
    }

    /// Create a scalar Tensor on the Tensor's device
    pub fn scalar_like(&self, v: T) -> Result<Self> {
        Tensor::scalar(v).on(self.device())
    } 

    /// Create a scalar Tensor on provided Device
    pub fn scalar_on(v:T,dev: Device) -> Result<Self>{
        Tensor::scalar(v).on(dev)
    }

    /// Check if two tensors are on same device
    pub fn same_device(&self, other: &Self) -> Result<()> {
        if self.device() != other.device() {
            Err(TensorError::DeviceMismatch { lhs: self.device(), rhs: other.device() })
        } else { Ok(()) }
    }

    /// Do a TensorOp on self in CPU and return
    pub fn via_host<R: Element>(&self, f: impl FnOnce(&Tensor<T>) -> Result<Tensor<R>>) -> Result<Tensor<R>> {
        if self.device().is_cpu() { return f(self); }
        let out = f(&self.cpu()?)?;
        if R::CUDA_TYPE.is_some() { out.to_device(self.device()) } else { Ok(out) }
    }

    /// Compact a tensor
    pub fn compact(&self) -> Result<Self> {
        if self.layout.is_contiguous() && self.layout.offset() == 0 && self.storage.len() == self.numel() {
            return Ok(self.clone());
        }
        match &*self.storage {
            Storage::Cpu(_) => Self::from_vec(self.host_data()?.into_owned(), self.shape()),
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::compact(self),
        }
    }

    /// Return a Contigous tensor
    pub fn to_contiguous(&self) -> Result<Self> {
        if self.layout.is_contiguous() { Ok(self.clone()) } else { self.compact() }
    }

    /// Get the Tensor according to layout view provided
    pub fn view_as(&self, layout: Layout) -> Self { Tensor { storage: self.storage.clone(), layout } }
    
    /// Reshape tensor, supporting one unknown dim
    pub fn reshape(&self, shape: &[isize]) -> Result<Self> {
        // Handle the -1 shape if present
        let known: usize = shape.iter().filter_map(|s| if *s >= 0 {Some(*s as usize)} else {None}).product();
        let n_neg = shape.iter().filter(|&&s| s < 0).count();
        if n_neg > 1 || (n_neg == 1 && (known == 0 || self.numel() % known != 0 /* This is since unknown dim is a whole num multiple cant be fractional */)) {
            return Err(TensorError::InvalidShape(format!("Cannot infer shape {:?}", shape)));
        }
        // Updated shape conisisting of no negatives
        let shape: Vec<usize> = shape.iter().map(|&s| if s < 0 { self.numel() / known } else { s as usize }).collect();
        if shape.iter().product::<usize>() != self.numel() { return Err(TensorError::InvalidShape(format!("Can't reshape {:?} into {:?}", self.shape(), shape)));}
        let base = self.to_contiguous()?;
        Ok(base.view_as(base.layout.reshape(&shape)?))
    }


    /// Reshape to a flat 1D tensor
    pub fn flatten(&self) -> Result<Self> { self.reshape(&[self.numel() as isize]) }

    /// Transpose along two dims
    pub fn transpose(&self, d0: isize, d1: isize) -> Result<Self> {
        let (a, b) = (normalize_dim(d0, self.ndim())?, normalize_dim(d1, self.ndim())?);
        Ok(self.view_as(self.layout.transpose(a, b)?))
    }

    /// Transpose along last two dims    
    pub fn t(&self) -> Result<Self> { self.transpose(-2, -1) }

    /// Takes a 0 indexed array containing all elems till len-1
    /// And then based on the value at that idx reorders the Tensor
    /// Eg: Convert a tensor like 6,7,8,9,10 -> 10,9,7,8,6 using dim=[4,3,1,2,0] 
    pub fn permute(&self, dims: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.permute(dims)?)) }

    /// Append a new dimension of 1 element
    pub fn unsqueeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.unsqueeze(normalize_dim_inclusive(dim, self.ndim())?)))}

    /// Remove a 1 element dimension
    pub fn squeeze(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.squeeze(normalize_dim(dim, self.ndim())?)?))}

    /// Remove all 1 element dims
    pub fn squeeze_all(&self) -> Result<Self> {
        let shape: Vec<isize> = self.shape().iter().copied().filter_map(|s| if s != 1{Some(s as isize)}else{None}).collect();
        self.reshape(&shape)
    }

    /// No copy layout broadcast
    pub fn broadcast_to(&self, shape: &[usize]) -> Result<Self> { Ok(self.view_as(self.layout.broadcast_to(shape)?)) }   
    pub fn expand(&self, shape: &[usize]) -> Result<Self> { self.broadcast_to(shape) }

    /// Pick a dim and get a slice from that dim
    pub fn narrow(&self, dim: isize, start: usize, len: usize) -> Result<Self> { Ok(self.view_as(self.layout.narrow(normalize_dim(dim, self.ndim())?, start, len)?))}

    /// Pick a dim  return the tensor along that entire dim
    pub fn select(&self, dim: isize, index: usize) -> Result<Self> { Ok(self.view_as(self.layout.select(normalize_dim(dim, self.ndim())?, index)?))}

    /// Similar to indexing operation
    pub fn index(self,index: &[isize]) -> Result<Self>{
        if self.ndim() < index.len() {return Err(TensorError::InvalidShape("Index provided is longer then tensor ndim".into()))}
        let sel_clone= self.clone();
        let shape = sel_clone.shape();
        let mut cur = self;
        for ((i,v),ndim) in index.iter().enumerate().zip(shape){
            cur = cur.select(i as isize, normalize_dim(*v, *ndim)?)?;
        }
        Ok(cur.clone())
    }


    /// Slice consecutive dimensions using [start, end, ...]
    pub fn slice(self,index: &[usize]) -> Result<Self>{
        if index.len() & 1 != 0{return Err(TensorError::InvalidShape("The index array has to be an even length array".into()));}
        if self.ndim() < index.len()/2 {return Err(TensorError::InvalidShape("The index array has more constraints than dimensions on tensor".into()));}

        let mut out = self;
        for (dim, range) in index.chunks_exact(2).enumerate() {
            let (start, end) = (range[0], range[1]);
            let dim_size = out.shape()[dim];
            if start > end || end > dim_size { return Err(TensorError::InvalidShape(format!( "Slice range {start}..{end} out of bounds for dimension {dim} with length {dim_size}"))); } 
            out = out.narrow(dim as isize, start, end - start)?;
        }
        Ok(out)
    }


    /// Reverse elem orderign along a dim
    pub fn flip(&self, dim: isize) -> Result<Self> { Ok(self.view_as(self.layout.flip(normalize_dim(dim, self.ndim())?)?))}

    /// Move dim to the last position suggested and made by AI for reductions
    pub fn movedim_last(&self, dim: usize) -> Result<Self> {
        let mut perm: Vec<usize> = (0..self.ndim()).filter(|&d| d != dim).collect();
        perm.push(dim);
        self.permute(&perm)
    }

    /// Parallelised Rayon Map function
    pub fn map<R: Element>(&self, f: impl Fn(T) -> R + Sync + Send) -> Result<Tensor<R>> {
        let data = self.host_data()?;
        let out = par::map_slice(&data, |&x| f(x));
        let t = Tensor::from_vec(out, self.shape())?;
        if R::CUDA_TYPE.is_some() { t.to_device(self.device()) } else { Ok(t) }
    }

    pub fn cast<U: Element>(&self) -> Result<Tensor<U>> { self.map(|x| U::from_f64(x.to_f64())) }

    /// Check if two tensors are equal using absolute and relative tolerance formula
    // To deal with FP
    pub fn allclose(&self, other: &Self, rtol: f64, atol: f64) -> bool {
        if self.shape() != other.shape() { return false; }
        match (self.host_data(), other.host_data()) {
            (Ok(a), Ok(b)) => a.iter().zip(b.iter()).all(|(x, y)| {
                let (x, y) = (x.to_f64(), y.to_f64());
                (x - y).abs() <= atol + rtol * y.abs()
            }),
            _ => false,
        }
    }

    /// Concats Tensors across an existing dim
    // Used AI to make this funcion
    pub fn cat(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {
        let first = *tensors.first().ok_or_else(|| TensorError::InvalidShape("No tensors provided to Concat".into()))?;
        let d = normalize_dim(dim, first.ndim())?;
        let mut out_shape = first.shape().to_vec();
        out_shape[d] = 0;
        for t in tensors {
            first.same_device(t)?;
            let ok = t.ndim() == first.ndim() && (0..t.ndim()).all(|i| i == d || t.shape()[i] == first.shape()[i]);
            if !ok { return Err(TensorError::ShapeMismatch { op: "Concat", lhs: first.shape().to_vec(), rhs: t.shape().to_vec() });}
            out_shape[d] += t.shape()[d];
        }
        let outer: usize = first.shape()[..d].iter().product();
        let inner: usize = first.shape()[d + 1..].iter().product();
        let datas: Vec<Cow<[T]>> = tensors.iter().map(|t| t.host_data()).collect::<Result<_>>()?;
        let mut out = Vec::with_capacity(out_shape.iter().product());
        for o in 0..outer {
            for (t, data) in tensors.iter().zip(&datas) {
                let chunk = t.shape()[d] * inner;
                out.extend_from_slice(&data[o * chunk..(o + 1) * chunk]);
            }
        }
        Tensor::from_vec(out, &out_shape)?.to_device(first.device())
    }

    // Create new Tensor by concatting with self
    pub fn cat_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{
        let cl = self.clone();
        let mut tensors = tensors.to_vec();
        tensors.insert(0, &cl);
        Tensor::<T>::cat(&tensors, dim)
    } 

    /// Stacks tensor along a dim new dim
    pub fn stack(tensors: &[&Tensor<T>], dim: isize) -> Result<Self> {
        let first = *tensors.first().ok_or_else(|| TensorError::InvalidShape("No Tensors provided to stack".into()))?;
        let d = normalize_dim_inclusive(dim, first.ndim())? as isize;
        let expanded: Vec<Tensor<T>> = tensors.iter().map(|t| t.unsqueeze(d)).collect::<Result<_>>()?; // new dim created for each tensor , dim [d0,d1,...dn+1]
        let refs: Vec<&Tensor<T>> = expanded.iter().collect();
        Self::cat(&refs, d) // Cat across th new dim
    }

    // Create new Tensor by stackign with self
    pub fn stack_with(&self,tensors: &[&Tensor<T>], dim: isize) -> Result<Self>{
        let cl = self.clone();
        let mut tensors = tensors.to_vec();
        tensors.insert(0, &cl);
        Tensor::<T>::stack(&tensors, dim)
    } 

    /// Slice of indexes along dims
    /// i.e dim=0,indices:[1,4,5] it selects the 1st ,4th and 5th row
    pub fn index_select(&self, dim: isize, indices: &[usize]) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        if let Some(&bad) = indices.iter().find(|&&i| i >= self.shape()[d]) { return Err(TensorError::InvalidShape(format!("Index {bad} out of bounds for dimension {d} with length {}",self.shape()[d]))); }
        let mut out_shape = self.shape().to_vec();
        out_shape[d] = indices.len();
        match &*self.storage {
            Storage::Cpu(_) => {
                let src = self.compact()?;
                let src_data = src.storage.as_cpu().expect("CPU compact stays on CPU");
                let inner: usize = self.shape()[d + 1..].iter().product();
                let outer: usize = self.shape()[..d].iter().product();
                let width = indices.len() * inner;
                let out_len = outer * width;
                let out = par::map_range(out_len, |i| {
                    let outer_i = i / width;
                    let in_block_i = i % width;
                    let selected_i = in_block_i / inner;
                    let inner_i = in_block_i % inner;
                    let src_i = outer_i * self.shape()[d] * inner + indices[selected_i] * inner + inner_i;
                    src_data[src_i]
                });
                Self::from_vec(out, &out_shape)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::index_select(self, d, indices, &out_shape),
        }
    }


    /// Select elements from flattened tensor using zero-based indices into 1d tensor
    /// Takes values at indices in ther flat repr of tensor
    pub fn take(&self, indices: &[usize]) -> Result<Self> {
        let flat = self.flatten()?;
        flat.index_select(0, indices)
    }

    /// Select elements from the flattened logical tensor using zero-based indices
    /// Same as Tensor::take
    pub fn gather_flat(&self, indices: &[usize]) -> Result<Self> {
        self.take(indices)
    }

    /// Gather values along `dim` using an integer index tensor. 
    /// Simular to permute wheere indices have elems 0..n where n is the number of elemenst across that dim
    pub fn gather(&self, dim: isize, indices: &Tensor<i64>) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        if indices.ndim() != self.ndim() || (0..self.ndim()).any(|axis| axis != d && indices.shape()[axis] != self.shape()[axis]){ return Err(TensorError::ShapeMismatch {op: "Gather",lhs: self.shape().to_vec(),rhs: indices.shape().to_vec()}); }
        let raw_indices = indices.host_data()?;
        if let Some(&bad) = raw_indices.iter().find(|&&i| i < 0 || i as u128 >= self.shape()[d] as u128) { return Err(TensorError::InvalidShape(format!("Gather index {bad} out of bounds for dimension {d} with length {}",self.shape()[d]))); }
        let index_data: Vec<usize> = raw_indices.iter().map(|&i| i as usize).collect();
        let out_shape = indices.shape().to_vec();
        match &*self.storage {
            Storage::Cpu(_) => {
                let src = self.compact()?;
                let src_data = src.storage.as_cpu().expect("CPU compact stays on CPU");
                let inner: usize = self.shape()[d + 1..].iter().product();
                let index_dim = indices.shape()[d];
                let width = index_dim * inner;
                let out = par::map_range(indices.numel(), |i| {
                    let outer_i = i / width;
                    let in_block_i = i % width;
                    let inner_i = in_block_i % inner;
                    let src_i = outer_i * self.shape()[d] * inner + index_data[i] * inner + inner_i;
                    src_data[src_i]
                });
                Self::from_vec(out, &out_shape)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::gather(self, d, &index_data, &out_shape),
        }
    }

    /// Split into 'size' chunks along dim
    pub fn split(&self, dim: isize, size: usize) -> Result<Vec<Self>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        (0..n).step_by(size.max(1)).map(|s| self.narrow(d as isize, s, size.min(n - s))).collect()
    }

    /// Split into n chunks along dim
    pub fn chunk(&self, dim: isize, chunks: usize) -> Result<Vec<Self>> {
        let d = normalize_dim(dim, self.ndim())?;
        let n = self.shape()[d];
        let chunk_sz = (n + chunks - 1) / chunks;
        (0..chunks).map(|i| {
            let st = i * chunk_sz;
            self.narrow(d as isize, st,chunk_sz.min(n - st))
        }).collect()
    }

    /// Select elements using bool mask
    pub fn masked_select(&self, mask: &Tensor<T>) -> Result<Self> {
        if self.shape() != mask.shape() { return Err(TensorError::ShapeMismatch { op: "masked_select", lhs: self.shape().to_vec(), rhs: mask.shape().to_vec() });}
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let mask_data = mask.host_data()?;
                let selected: Vec<T> = data.iter().zip(mask_data.iter()).filter(|&(_, m)| *m != T::zero()).map(|(&v, _)| v).collect();
                Self::from_vec(selected.clone(), &[selected.len()])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::masked_select(self, mask),
        }
    }

    /// Scatter values at indices along dim
    pub fn scatter(&self, dim: isize, index: &Tensor<i64>, src: &Tensor<T>) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        if index.shape() != src.shape() { return Err(TensorError::ShapeMismatch { op: "scatter", lhs: index.shape().to_vec(), rhs: src.shape().to_vec() }); }
        match &*self.storage {
            Storage::Cpu(_) => {
                let mut out = self.to_vec()?;
                let index_data = index.host_data()?;
                let src_data = src.host_data()?;
                let inner: usize = self.shape()[d + 1..].iter().product();
                for i in 0..src.numel() {
                    let outer_i = i / (src.shape()[d] * inner);
                    let in_block_i = i % (src.shape()[d] * inner);
                    let inner_i = in_block_i % inner;
                    let idx = index_data[i] as usize;
                    if idx < self.shape()[d] {
                        let out_i = outer_i * self.shape()[d] * inner + idx * inner + inner_i;
                        out[out_i] = src_data[i];
                    }
                }
                Self::from_vec(out, self.shape())
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => crate::cuda::scatter(self, d, index, src),
        }
    }

    /// Indices that would sort the tensor
    pub fn argsort(&self) -> Result<Tensor<i64>> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let mut indexed: Vec<(T, usize)> = data.iter().enumerate().map(|(i, &v)| (v, i)).collect();
                indexed.sort_by(|a, b| {
                    match (a.0.to_f64().is_nan(), b.0.to_f64().is_nan()) {
                        (true, true) => std::cmp::Ordering::Equal,
                        (true, false) => std::cmp::Ordering::Greater,
                        (false, true) => std::cmp::Ordering::Less,
                        (false, false) => a.0.partial_cmp(&b.0).unwrap_or(std::cmp::Ordering::Equal),
                    }
                });
                Tensor::from_vec(indexed.iter().map(|(_, i)| *i as i64).collect(), self.shape())
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let cpu_self = self.cpu()?;
                let result = cpu_self.argsort()?;
                result.to_device(self.device())
            }
        }
    }

    /// Return unique elements in tensor
    pub fn unique(&self) -> Result<Self> {
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let mut sorted: Vec<T> = data.to_vec();
                sorted.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
                sorted.dedup();
                let l = sorted.len();
                Self::from_vec(sorted, &[l])
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let cpu_self = self.cpu()?;
                let result = cpu_self.unique()?;
                result.to_device(self.device())
            }
        }
    }

    /// Return top k elements and their indices
    pub fn topk(&self, k: usize) -> Result<(Self, Tensor<i64>)> {
        let argsorted = self.argsort()?;
        let top_indices = argsorted.flatten()?.narrow(0, 0, k)?;
        let top_values = self.take(&top_indices.host_data()?.iter().map(|&i| i as usize).collect::<Vec<_>>())?;
        Ok((top_values, top_indices))
    }

    /// Repeat tensor along dims
    pub fn repeat(&self, dim: isize, repeats: usize) -> Result<Self> {
        let d = normalize_dim(dim, self.ndim())?;
        let mut out_shape = self.shape().to_vec();
        out_shape[d] *= repeats;
        match &*self.storage {
            Storage::Cpu(_) => {
                let data = self.host_data()?;
                let inner: usize = self.shape()[d + 1..].iter().product();
                let dim_size = self.shape()[d];
                let out_len = out_shape.iter().product();
                let out = par::map_range(out_len, |i| {
                    let outer_i = i / (repeats * dim_size * inner);
                    let dim_i = (i / inner) % dim_size;
                    let inner_i = i % inner;
                    let src_i = outer_i * dim_size * inner + dim_i * inner + inner_i;
                    data[src_i]
                });
                Self::from_vec(out, &out_shape)
            }
            #[cfg(feature = "cuda")]
            Storage::Cuda(_) => {
                let cpu_self = self.cpu()?;
                let result = cpu_self.repeat(0, repeats)?;
                result.to_device(self.device())
            }
        }
    }

    /// Len of tensor along a dim
    pub fn len(&self,dim:isize) -> Result<usize>{
        Ok(self.select(dim, 0)?.to_vec()?.len())
    }

    pub fn deref_as_f64(&self) -> Result<Vec<f64>>{
        Ok(self.to_vec()?.iter().map(|x| x.to_f64()).collect())
    }

    pub fn deref_as_f32(&self) -> Result<Vec<f32>>{
        Ok(self.to_vec()?.iter().map(|x| x.to_f32()).collect())
    }

}

pub fn deref_as_f64<T:Float>(v:&Vec<T>) -> Vec<f64>{
    v.iter().map(|x| x.to_f64()).collect()
}

pub fn deref_as_f32<T:Float>(v:&Vec<T>) -> Vec<f32>{
    v.iter().map(|x| x.to_f32()).collect()
}
```

### `Utilities/Cargo.toml`

- 214 bytes; 10 lines; SHA-256 `e92e1a9b31b538bd353a0f27e671b30b84baefce505933491ef4f1377e28b11a`.

```toml
[package]
name = "Utilities"
version = "0.1.0"
edition = "2024"

[dependencies]
chrono = { version = "0.4.40", features = ["serde"] }
serde = { version = "1.0" , features = ["derive"]}
serde_json = "1"
libc = "0.2"
```

### `Utilities/src/device.rs`

- 689 bytes; 30 lines; SHA-256 `4bb77a679cb12861e78f0bffc65b0f831b09e385f11de28a01f314e91b09a37d`.

```rust
pub mod Device{
    #[allow(non_snake_case,non_camel_case_types,dead_code)]
    use std::fmt;

    #[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
    pub enum Device {
        Cpu,
        Cuda(usize),
    }

    impl Device {
        pub fn is_cpu(&self) -> bool {
            matches!(self, Device::Cpu)
        }
        pub fn is_cuda(&self) -> bool {
            matches!(self, Device::Cuda(_))
        }

    }

    impl fmt::Display for Device {
        fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
            match self {
                Device::Cpu => write!(f, "cpu"),
                Device::Cuda(i) => write!(f, "cuda:{i}"),
            }
        }
    }

}
```

### `Utilities/src/lib.rs`

- 2,691 bytes; 96 lines; SHA-256 `97d45c3f314286b1e672b9767e854f85161cff2048ac7ad4346b1a980c922c11`.

```rust
pub mod random;
pub mod device;
pub mod misc;
pub mod logger;
pub mod pipelines;

#[allow(non_snake_case,non_camel_case_types,dead_code)]
pub mod Utilities{

    // Some trait definations for the numpy based impl of scalars,vectors and matrices
    
    use std::ops::{Add, Div, Mul, Sub};

use crate::device::Device::Device;

    pub trait Shape{
        fn shape(&self) -> &[usize]; // Shape

        // No of dims
        fn ndim(&self) -> usize{
            self.shape().len()
        }

        // No of elems
        fn numel(&self) -> usize{
            self.shape().iter().product()
        }  
    }

    pub trait Storage {
        type Elem;
        fn len(&self) -> usize;
        fn device(&self) -> &Device;
        fn as_ptr(&self) -> *const Self::Elem;
        fn as_mut_ptr(&mut self) -> *mut Self::Elem;
    }

    pub trait Layout {
        fn shape(&self) -> &[usize];
        // How much to move from onen dim to another,eg:  (2,3) so return = [3,1] i.e to mmove to next value in resp deim we need to move foerard by this many elem chunks
        fn strides(&self) -> &[isize];
        fn offset(&self) -> isize; // Offset in memory/storage
        fn is_contiguous(&self) -> bool; // Are the elems contigious in memory/storage
    }

    pub trait Tensor<T>: Shape + Layout + Storage + Sized + Add + Sub + Mul + Div + MinMathsContract<Self,T> + VectorOpsContract<Self,T>{
        fn unpack(self) -> dyn Iterator<Item = T>;
        fn reshape(&self,shape: &[usize]) -> Self; // Get a new reshaped Tensor
        fn view(&self,shape: &[usize],strides: &[isize]) -> Self; // Get a slice
        fn On(&mut self,dev: &Device ); // Move Tensor to a Device
    }
    

    // EG: Tensor<_Tensor,f32>
    pub trait MinMathsContract<M: Tensor<T>,T>{
        fn Min(&self) -> T;
        fn Max(&self) -> T;
        fn Count(&self) -> usize;
        fn Mag(&self) -> T;
        fn Percentile(&self,ptile: f64) -> f64;

        fn Mean(&self) -> f64;
        fn Median(&self) -> f64;
        fn Mode(&self) -> f64;

        fn SD(&self) -> f64;
        fn Var(&self) -> f64;

        fn Cov(&self,other: & impl MinMathsContract<M,T>) -> f64;
        fn Pearson_coeff(&self,other: &M) -> f64;
    }

    pub trait VectorOpsContract<M: Tensor<T>,T>{
        fn Dot(&self,other: &M) -> Self;
        fn Cross(&self,other: &M) -> Self;
        fn Norm(&self,other: &M) -> Self;
        fn Mag(&self,other: &M) -> Self;
        fn Empty(&self) -> Self;
        fn Eye(&self) -> Self;
        fn Arange(&self,range: (T,T,T)) -> Self;
        fn Random(&self,dim: &[usize],seed: u64) -> Self;
    }

    pub enum Quartile{
        Q1,
        Q2,
        Q3,
        Q(u8)
    }






}
```

### `Utilities/src/logger.rs`

- 7,437 bytes; 192 lines; SHA-256 `61b7023f44c97cc704f8f415adb2b26b4a121733345e0fe6ce27a1e7a8b73671`.

```rust
use std::{collections::HashMap, error::Error, fs, hash::Hash, os::fd::RawFd, path::{Path, PathBuf}};

use chrono::Utc;

#[allow(non_snake_case,non_camel_case_types,dead_code,unreachable_code,unused)]
pub struct Logger{
    pub fflush: usize,
    pub curf: usize,
    pub sflush: usize,
    pub buff: Vec<u8>,
    pub metadata: HashMap<String,String>,
    pub output_stream: Option<OutputStream>,
    pub fmt: Option<String>
}

pub enum t_Logger{
    Frequency(usize),
    Size(usize),
    SizedFrequent(usize,usize)
}


pub enum LogType{
    Warn,
    Info,
    Error,
    Success,
    Debug,
    Trace,
    Log
}


pub enum OutputStream{
    File(String),
    Window(usize),
    FD(u16)
}


impl Logger{

    pub fn new(ty: t_Logger,op: Option<OutputStream>,meta:Option<HashMap<String,String>>) -> Self{
        let mut ret = Self{curf:0,fmt:None,fflush:0,sflush:0,buff:vec![],metadata:HashMap::new(),output_stream:None};
        match ty{
            t_Logger::Frequency(f) => {ret.fflush = f;}
            t_Logger::Size(s) => {ret.sflush = s;}
            t_Logger::SizedFrequent(s,f) => {ret.fflush = f;ret.sflush = s;}
        }
        ret.output_stream = op;
        if let Some(meta) = meta{
            ret.metadata = meta;
        }
        ret
    }

    fn flush(&mut self) {
    }

    pub fn LOG(&mut self,log_lvl:LogType,mssg: &str) -> Result<(),Box<dyn Error>>{
        let logstr = if let Some(fmt) = &self.fmt{
            fmt.replace("{LOG_CATEGORY}",stringify!(log_lvl)).replace("{LOG_LEVEL}", stringify!(log_lvl)).replace("{MSSG}", mssg).replace("{TIMESTAMP}",&Utc::now().to_string())
        }else{
            format!("[{}]{}: {}\n",stringify!(log_lvl),Utc::now().to_string(),mssg)
        };
        match (self.fflush,self.sflush) {
            (0,x) => {
              if self.buff.len() + logstr.len() <= x{
                self.buff.append(&mut logstr[..].as_bytes().to_vec());
              }else{
                if let Some(z) = &self.output_stream{
                        match z{
                            OutputStream::Window(id) => {
                                todo!();
                                //let window_handle = GetWindow(id);
                                //window_handle.write(logstr);

                            },
                            OutputStream::FD(fd) => {
                                let fd = RawFd::from(*fd);
                                let errcode = unsafe{ libc::write(fd, self.buff.as_ptr().cast(),self.buff.len())};
                                if errcode <= 0{return Err(Box::new(std::io::Error::from(std::io::ErrorKind::Other)))}
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                            },
                            OutputStream::File(pth)  => {
                                let buff = self.buff.clone();
                                self.buff.clear();
                                fs::write(&pth,fs::read_to_string(pth)? + &String::from_utf8(buff)?)?;
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                            }
                        }
                    }
                    else{
                        let buff = self.buff.clone();
                        self.buff.clear();
                        println!("{}",String::from_utf8(buff)?);
                        self.buff.append(&mut logstr.as_bytes().to_vec());
                    }
              }
            },
            (x,0) => {
            if self.curf <= x{
                self.buff.append(&mut logstr[..].as_bytes().to_vec());
                self.curf += 1;
              }else{
                if let Some(z) = &self.output_stream{
                        match z{
                            OutputStream::Window(id) => {
                                todo!();
                                //let window_handle = GetWindow(id);
                                //window_handle.write(logstr);
                                // self.curf = 1
                            },  
                            OutputStream::FD(fd) => {
                                let fd = RawFd::from(*fd);
                                let errcode = unsafe{ libc::write(fd, self.buff.as_ptr().cast(),self.buff.len())};
                                if errcode <= 0{return Err(Box::new(std::io::Error::from(std::io::ErrorKind::Other)))}
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            },
                            OutputStream::File(pth)  => {
                                let buff = self.buff.clone();
                                self.buff.clear();
                                fs::write(&pth,fs::read_to_string(pth)? + &String::from_utf8(buff)?)?;
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            }
                        }
                    }
                    else{
                        let buff = self.buff.clone();
                        self.buff.clear();
                        println!("{}",String::from_utf8(buff)?);
                        self.buff.append(&mut logstr.as_bytes().to_vec());
                        self.curf = 1;
                    }
              }

            }
            (x,y) => {
                // TODO: //FIXME:
                todo!();
            if self.curf <= x{
                self.buff.append(&mut logstr[..].as_bytes().to_vec());
                self.curf += 1;
              }else{
                if let Some(z) = &self.output_stream{
                        match z{
                            OutputStream::Window(id) => {
                                todo!();
                                //let window_handle = GetWindow(id);
                                //window_handle.write(logstr);
                                // self.curf = 1
                            },  
                            OutputStream::FD(fd) => {
                                let fd = RawFd::from(*fd);
                                let errcode = unsafe{ libc::write(fd, self.buff.as_ptr().cast(),self.buff.len())};
                                if errcode <= 0{return Err(Box::new(std::io::Error::from(std::io::ErrorKind::Other)))}
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            },
                            OutputStream::File(pth)  => {
                                let buff = self.buff.clone();
                                self.buff.clear();
                                fs::write(&pth,fs::read_to_string(pth)? + &String::from_utf8(buff)?)?;
                                self.buff.append(&mut logstr.as_bytes().to_vec());
                                self.curf = 1;
                            }
                        }
                    }
                    else{
                        let buff = self.buff.clone();
                        self.buff.clear();
                        println!("{}",String::from_utf8(buff)?);
                        self.buff.append(&mut logstr.as_bytes().to_vec());
                        self.curf = 1;
                    }
              }

            }
        }

        Ok(())
    } 



}




```

### `Utilities/src/misc.rs`

- 557 bytes; 25 lines; SHA-256 `033e26db101934e786f37b163cdf410fc3066044c5159a5c45ac9f6f22fa243e`.

```rust
pub trait IntLike{}
pub trait FloatLike{}
pub trait SignedIntLike{}

impl IntLike for i8{}
impl IntLike for i16{}
impl IntLike for i32{}
impl IntLike for i64{}
impl IntLike for isize{}
impl IntLike for u8{}
impl IntLike for u16{}
impl IntLike for u32{}
impl IntLike for u64{}
impl IntLike for usize{}

impl FloatLike for f32{}
impl FloatLike for f64{}

impl SignedIntLike for i8{}
impl SignedIntLike for i16{}
impl SignedIntLike for i32{}
impl SignedIntLike for i64{}
impl SignedIntLike for isize{}
impl SignedIntLike for f32{}
impl SignedIntLike for f64{}
```

### `Utilities/src/pipelines.rs`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```rust

```

### `Utilities/src/random.rs`

- 1,527 bytes; 48 lines; SHA-256 `550445687eab221c507a72426d859bd3b1ffbe67780a05b67d09de092eef2bfe`.

```rust
pub mod Random{
// Xoshiro256** PRNG

    use std::f64::consts::PI;

    pub struct Rng {
        s: [u64; 4],
    }

    impl Rng {
        // Spreading seed over 4 xoshiro states 
        pub fn seed(seed: u64) -> Self {
            let mut z = seed;
            let mut next = || {
                z = z.wrapping_add(0x9E3779B97F4A7C15);
                let mut x = z;
                x = (x ^ (x >> 30)).wrapping_mul(0xBF58476D1CE4E5B9);
                x = (x ^ (x >> 27)).wrapping_mul(0x94D049BB133111EB);
                x ^ (x >> 31)
            };
            Rng { s: [next(), next(), next(), next()] }
        }

        pub fn next_u64(&mut self) -> u64 {
            let r = self.s[0].wrapping_add(self.s[3]).rotate_left(23).wrapping_add(self.s[0]);
            let t = self.s[1] << 17;
            self.s[2] ^= self.s[0];
            self.s[3] ^= self.s[1];
            self.s[1] ^= self.s[2];
            self.s[0] ^= self.s[3];
            self.s[2] ^= t;
            self.s[3] = self.s[3].rotate_left(45);
            r
        }

        // float ISO trick for uniform disrib btwn [0,1)
        pub fn uniform(&mut self) -> f64 {
            (self.next_u64() >> 11) as f64 / (1u64 << 53) as f64
        }

        // Normal distrib using box Muller approximation
        pub fn normal(&mut self) -> f64 {
            let u1 = self.uniform().max(f64::MIN_POSITIVE); // Avoid u1 becoming 0 for ln
            let u2 = self.uniform();
            (-2.0 * u1.ln()).sqrt() * (2.0 * PI * u2).cos()
        }
    }
}
```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 12,135 bytes; 469 lines; SHA-256 `43fd0cb5606725ef479eb573af4818f74c8d59412a15f7abebb8162e3c42e86e`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "TZoR"
version = "0.1.0"
dependencies = [
 "Utilities",
 "cudarc",
 "rayon",
]

[[package]]
name = "Utilities"
version = "0.1.0"
dependencies = [
 "chrono",
 "libc",
 "serde",
 "serde_json",
]

[[package]]
name = "android_system_properties"
version = "0.1.6"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "ae221649c9976a6f6c56ae1facf410f3ddb33cc661c4b7b61020a912d4237fbc"
dependencies = [
 "libc",
]

[[package]]
name = "autocfg"
version = "1.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f2032f911046de80f0a198e0901378627c33f59ea0ac00e363d481118bd70a53"

[[package]]
name = "bumpalo"
version = "3.20.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "72f5acc6cb2ba439de613abc23857ec3d78374d8ed5ac84e9d11336e87da8649"

[[package]]
name = "cc"
version = "1.10.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "86e055fa6e3e40ad6187ba25b6855eeb635d5271f8e0f0e1e9a5826b8d75bea0"
dependencies = [
 "find-msvc-tools",
 "shlex",
]

[[package]]
name = "cfg-if"
version = "1.0.5"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4e7648175b45a9a48536d676f68d918270699102aa8dab5496df06904c914600"

[[package]]
name = "chrono"
version = "0.4.45"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1aa79e62e7697b8e29b513a68abacf485adcd1fe8284a4316c5ae868e6633327"
dependencies = [
 "iana-time-zone",
 "js-sys",
 "num-traits",
 "serde",
 "wasm-bindgen",
 "windows-link",
]

[[package]]
name = "core-foundation-sys"
version = "0.8.7"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "773648b94d0e5d620f64f280777445740e61fe701025087ec8b57f45c791888b"

[[package]]
name = "crossbeam-deque"
version = "0.8.8"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "622f3fc73690be383c7214310406f28a90e6edeadc3cea882f9d71e495b9711a"
dependencies = [
 "crossbeam-epoch",
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-epoch"
version = "0.9.21"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "dc74980687109a3b14c72fd458107bf0baa1da1a1a805e178d15501ba9b86d9d"
dependencies = [
 "crossbeam-utils",
]

[[package]]
name = "crossbeam-utils"
version = "0.8.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a31eee39dddec8330830986fcd7625edb5a24ec90ea038215273bbc3adb08ac6"

[[package]]
name = "cudarc"
version = "0.19.10"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7359bf1de037ddada72729c3acec9b040f3468400c6e9e740b01ba0cd2e89562"
dependencies = [
 "libloading",
]

[[package]]
name = "either"
version = "1.19.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0e9c71c2167ca323c882b99918929403426e2373ea17242ff5653e0d5e1058be"

[[package]]
name = "find-msvc-tools"
version = "0.1.15"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "1c66915cc5391097de7a2b0b972e8505aa33c0df401fd3a6811dbdb32881ba48"

[[package]]
name = "futures-core"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "92d699e522242e69e3003b94ecc1f960f3a5e015aa7c5d7486e65ad01dd94f5e"

[[package]]
name = "futures-task"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cd417de3d1d015fc3bfd2b1ea46dfc7bab72ef86f1cc7cc9c78e728b34a6d1fd"

[[package]]
name = "futures-util"
version = "0.3.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0d50a92467f8ba5dd6e3ee5d4bd04d73ab2e4e1c44474a0674821dfce14b79bc"
dependencies = [
 "futures-core",
 "futures-task",
 "pin-project-lite",
 "slab",
]

[[package]]
name = "iana-time-zone"
version = "0.1.65"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e31bc9ad994ba00e440a8aa5c9ef0ec67d5cb5e5cb0cc7f8b744a35b389cc470"
dependencies = [
 "android_system_properties",
 "core-foundation-sys",
 "iana-time-zone-haiku",
 "js-sys",
 "log",
 "wasm-bindgen",
 "windows-core",
]

[[package]]
name = "iana-time-zone-haiku"
version = "0.1.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f31827a206f56af32e590ba56d5d2d085f558508192593743f16b2306495269f"
dependencies = [
 "cc",
]

[[package]]
name = "itoa"
version = "1.0.18"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8f42a60cbdf9a97f5d2305f08a87dc4e09308d1276d28c869c684d7777685682"

[[package]]
name = "js-sys"
version = "0.3.107"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "8dc09d2154098bbf4ef54eab6b117a3c24cbbffe94046b16ee6d6d4510584d3a"
dependencies = [
 "cfg-if",
 "futures-util",
 "wasm-bindgen",
]

[[package]]
name = "libc"
version = "0.2.191"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "65cd87c9a6d60536580b316ad985726104730a5151c99845f2490428ef91240a"

[[package]]
name = "libloading"
version = "0.9.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "754ca22de805bb5744484a5b151a9e1a8e837d5dc232c2d7d8c2e3492edc8b60"
dependencies = [
 "cfg-if",
 "windows-link",
]

[[package]]
name = "log"
version = "0.4.34"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f9f8bd3e56ce4dfc153cf470fffbfa98c7620958b312ca5c3a4b8d5181fd13c6"

[[package]]
name = "memchr"
version = "2.8.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf8baf1c55e62ffcace7a9f06f4bd9cd3f0c4beb022d3b367256b91b87513d98"

[[package]]
name = "num-traits"
version = "0.2.19"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "071dfc062690e90b734c0b2273ce72ad0ffa95f0c74596bc250dcfd960262841"
dependencies = [
 "autocfg",
]

[[package]]
name = "pin-project-lite"
version = "0.2.17"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a89322df9ebe1c1578d689c92318e070967d1042b512afbe49518723f4e6d5cd"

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
name = "rayon"
version = "1.12.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "fb39b166781f92d482534ef4b4b1b2568f42613b53e5b6c160e24cfbfa30926d"
dependencies = [
 "either",
 "rayon-core",
]

[[package]]
name = "rayon-core"
version = "1.13.0"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "22e18b0f0062d30d4230b2e85ff77fdfe4326feb054b9783a3460d8435c8ab91"
dependencies = [
 "crossbeam-deque",
 "crossbeam-utils",
]

[[package]]
name = "rustversion"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "cf54715a573b99ac80df0bc206da022bcd442c974952c7b9720069370852e21f"

[[package]]
name = "serde"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "4148590afebada386688f18773da617792bf2ef03ffc1e4cbd2b1d45b023e0ba"
dependencies = [
 "serde_core",
 "serde_derive",
]

[[package]]
name = "serde_core"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "67dca2c9c51e58a4791a4b1ed58308b39c64224d349a935ab5039aa360942a48"
dependencies = [
 "serde_derive",
]

[[package]]
name = "serde_derive"
version = "1.0.229"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7a5d71263a5a7d47b41f6b3f06ba276f10cc18b0931f1799f710578e2309348"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 3.0.9",
]

[[package]]
name = "serde_json"
version = "1.0.154"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "e7e9cc8b1b85264074fbcc02a88680c4096b1e47df8f739dceb03bf482f04bd6"
dependencies = [
 "itoa",
 "memchr",
 "serde",
 "serde_core",
 "zmij",
]

[[package]]
name = "shlex"
version = "2.0.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f8fadd59c855ef2080decdef8ff161eb6661b86933c9d82e5ba29dc602a55aba"

[[package]]
name = "slab"
version = "0.4.12"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "0c790de23124f9ab44544d7ac05d60440adc586479ce501c1d6d7da3cd8c9cf5"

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
name = "syn"
version = "3.0.9"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "d78c8dee4c7bf0e14673097256fed6142ce9d3b85a408189d07482442145823b"
dependencies = [
 "proc-macro2",
 "quote",
 "unicode-ident",
]

[[package]]
name = "unicode-ident"
version = "1.0.27"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a2c754d6c33795a1c324727428e5a7dedb5b06195f9890bdbcba760d3e246563"

[[package]]
name = "wasm-bindgen"
version = "0.2.130"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "a0181c14ddd6c7b8b0b0132a5f1ea2f32be0d893cd3ea97b6e3b28886b8a3d1c"
dependencies = [
 "cfg-if",
 "rustversion",
 "wasm-bindgen-macro",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-macro"
version = "0.2.130"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "6e931a02a39abdbf66966fc35902b5ed58344750a70885bed4ebb3d8eaf28ed9"
dependencies = [
 "quote",
 "wasm-bindgen-macro-support",
]

[[package]]
name = "wasm-bindgen-macro-support"
version = "0.2.130"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "2ca4b54280e455bd831e33a6b8e734baf432fe63fbc35c42ac14ce67a043a53a"
dependencies = [
 "bumpalo",
 "proc-macro2",
 "quote",
 "syn 3.0.9",
 "wasm-bindgen-shared",
]

[[package]]
name = "wasm-bindgen-shared"
version = "0.2.130"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3b1f9c3798725016c6ee5f2f57869ec0831e8bbc0ab0310a86e787e97f41389e"
dependencies = [
 "unicode-ident",
]

[[package]]
name = "windows-core"
version = "0.62.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "b8e83a14d34d0623b51dce9581199302a221863196a1dde71a7663a4c2be9deb"
dependencies = [
 "windows-implement",
 "windows-interface",
 "windows-link",
 "windows-result",
 "windows-strings",
]

[[package]]
name = "windows-implement"
version = "0.60.2"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "053e2e040ab57b9dc951b72c264860db7eb3b0200ba345b4e4c3b14f67855ddf"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-interface"
version = "0.59.3"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "3f316c4a2570ba26bbec722032c4099d8c8bc095efccdc15688708623367e358"
dependencies = [
 "proc-macro2",
 "quote",
 "syn 2.0.119",
]

[[package]]
name = "windows-link"
version = "0.2.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "f0805222e57f7521d6a62e36fa9163bc891acd422f971defe97d64e70d0a4fe5"

[[package]]
name = "windows-result"
version = "0.4.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7781fa89eaf60850ac3d2da7af8e5242a5ea78d1a11c49bf2910bb5a73853eb5"
dependencies = [
 "windows-link",
]

[[package]]
name = "windows-strings"
version = "0.5.1"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "7837d08f69c77cf6b07689544538e017c1bfcf57e34b4c0ff58e6c2cd3b37091"
dependencies = [
 "windows-link",
]

[[package]]
name = "zmij"
version = "1.0.23"
source = "registry+https://github.com/rust-lang/crates.io-index"
checksum = "29666d0abbfad1e3dc4dcf6144730dd3a3ab225bbbdac83319345b1b44ccfc1b"
```
