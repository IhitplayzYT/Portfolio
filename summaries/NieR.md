# NieR — Project context archive

> Generated 2026-12-18 from `Projects/NieR`. Complete included text files are embedded below.

## Project metadata

- Name: `NieR`
- Greek sin: phi
- Era: IV — The Sins of the Finality
- Sin: Phi
- Subtitle: A Rust neural-network library for composing tensor layers, losses, optimizers, and sequential training flows.
- Description: NieR exposes the NeuralNets crate, a generic Rust API built on the sibling Tensors, Utilities, and Metrics crates. Its layers include dense, convolutional and transposed convolution, normalization, pooling, recurrent, attention, transformer, token embedding, and positional encoding components. Sequential combines these into models with inference, batch updates, epoch fitting, class-index helpers, evaluation, and learning-rate schedules. The repository has detailed source guides and shape notes.
- GitHub repository: https://github.com/IhitplayzYT/NieR
- Technology stack: Rust, Neural Networks, Autograd, Tensor Layers, Optimization
- Source directory: `Projects/NieR/`
- Included readable files: 29 (265,667 bytes)
- Excluded paths/assets: 1 (0 bytes)

## Directory and file inventory

```text
NieR/
  .env [excluded; 0 bytes]
  .gitignore
  Cargo.lock
  Cargo.toml
  docker-compose.yml
  docs/
  docs/basic-layers.md
  docs/cnn.md
  docs/common.md
  docs/loss.md
  docs/model.md
  docs/optim.md
  docs/sequence-layers.md
  LICENSE
  Makefile
  README.md
  src/
  src/common.rs
  src/helper.rs
  src/layer.rs
  src/layers/
  src/layers/attention.rs
  src/layers/basic.rs
  src/layers/cnn.rs
  src/layers/mod.rs
  src/layers/positional.rs
  src/layers/rnn.rs
  src/layers/spec.rs
  src/lib.rs
  src/loss.rs
  src/main.rs
  src/nn.rs
  src/optim.rs
```

## Pruned directories

Generated builds, dependency checkouts/caches, and runtime output directories are not embedded. Their paths and total on-disk sizes at archive time are listed here.
- `.git/` — pruned directory; 122,191 bytes across files.
- `target/` — pruned directory; 2,806,807 bytes across files.

## Dependency and build files

- `Cargo.toml`
- `Makefile`

## README documentation and usage

### `README.md`

# NieR

NieR is a Rust neural-network crate for composing tensor layers, evaluating losses, and training sequential models. It provides dense, convolutional, recurrent, normalization, pooling, attention, transformer, and positional-encoding layers, plus optimizers and learning-rate schedules.

## Workspace dependencies

NieR uses **TZoR** for tensor storage, operations, devices, and automatic differentiation. Keep a TZoR checkout available at the sibling path expected by this crate's `Cargo.toml` (currently `../Tensors`). **DfPr** provides dataset loading and preprocessing for applications that feed data into NieR; it is a companion crate and is not currently a direct dependency in NieR's manifest. Clone both crates when setting up the full local project, and make sure the local paths in the crate manifests point to those checkouts.

NieR's manifest also refers to the `Utilities` and `Metrics` crates used for device/random support and metric loss calculation.

## Quick start

```rust
use NeuralNets::{Activation, Initializer, Loss, Sequential};
use NeuralNets::optim::Optimizer;
use Tensors::{dtype::F32, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

fn main() -> NeuralNets::Result<()> {
    let mut rng = Rng::seed(7);
    let mut model = Sequential::<F32>::new_on(Device::Cpu);
    model.emplace_dense(2, 8, Activation::Relu, Initializer::He, &mut rng)?
         .emplace_dense(8, 1, Activation::Sigmoid, Initializer::Xavier, &mut rng)?;

    let x = Tensor::<F32>::from_vec(vec![0.0, 1.0, 1.0, 0.0], &[2, 2])?;
    let y = Tensor::<F32>::from_vec(vec![1.0, 0.0], &[2, 1])?;
    let mut optimizer = Optimizer::adam(F32::from_f32(0.001))?;
    let loss = model.train_on_batch(&x, &y, Loss::BinaryCrossEntropy, &mut optimizer)?;
    println!("batch loss: {loss:?}");
    Ok(())
}
```

The exact tensor constructors and device types come from TZoR and Utilities. Most NieR fallible APIs use `NeuralNets::Result<T>`, which is an alias for TZoR's `TensorError` result.

## Guides

- [Model building and training](docs/model.md): `Sequential`, inference, training, fit options, embeddings, class-index targets, and validation.
- [Common types and layer dispatch](docs/common.md): activation, initializer, loss and training enums/types, `Layer`, initialization, and shared helpers.
- [Basic layers](docs/basic-layers.md): dense, normalization, residual, dropout, identity, reshape, and learned PReLU layers.
- [Convolution and pooling](docs/cnn.md): 1D/2D convolution, transposed convolution, and pooling APIs.
- [Recurrent, attention, and transformer layers](docs/sequence-layers.md): LSTM, GRU, attention, multi-head attention, transformer encoder, token embeddings, and positional encodings.
- [Losses](docs/loss.md): loss formulas, gradient helpers, metrics, and one-hot encoding.
- [Optimizers and schedules](docs/optim.md): optimizer kinds, state, gradient clipping, and learning-rate schedules.

## Tensor shapes at a glance

| Operation | Expected input shape |
| --- | --- |
| Dense, normalization, PReLU | `[..., features]` (at least two dimensions for feature-aware validation) |
| Conv1d and 1D pooling | `[batch, channels, length]` |
| Conv2d and 2D pooling | `[batch, channels, height, width]` |
| LSTM and GRU | `[batch, sequence, input_features]` |
| Attention, multi-head attention, transformer | `[batch, sequence, embed_dim]` |
| Token embedding IDs | any shape of `i32`; output appends `embed_dim` |

## Source map

| Path | API area |
| --- | --- |
| `src/nn.rs` | Sequential model composition, inference, training, evaluation |
| `src/layer.rs`, `src/common.rs` | Layer dispatch, activations, initialization and common types |
| `src/layers/` | Basic, convolutional, recurrent, attention, positional and embedding layers |
| `src/loss.rs` | Loss computation and class-label conversion |
| `src/optim.rs` | Optimizers and learning-rate schedules |

## Excluded files and assets

Credential files, generated/cache/dependency directories, bulk logs/results, non-standard lockfiles, binary/non-UTF-8 files, and symlinks are inventoried here but not copied into this archive.
- `.env` — sensitive configuration; 0 bytes
- `Cargo.lock` — generated data or dependency lockfile; 148 bytes

## Declared code symbols

The index below is extracted from source declarations; full source follows.

### `src/common.rs`
- 2: `pub type Result<T> = std::result::Result<T, TensorError>;`
- 4: `pub(crate) fn invalid(message: impl Into<String>) -> TensorError {`
- 10: `pub enum Activation {`
- 31: `pub enum Initializer {`
- 60: `pub enum Loss {`
- 75: `pub struct FitOptions {`
- 82: `impl Default for FitOptions {`
- 83: `fn default() -> Self { Self {epochs: 100,batch_size: 32,shuffle: true,seed: 42} }`
- 87: `pub struct EpochMetrics {`
- 94: `pub fn valid_unit(x: f64) -> bool {x.is_finite() && (0.0..1.0).contains(&x)}`
- 95: `pub fn valid_positive(x: f64) -> bool {x.is_finite() && x > 0.0}`
- 96: `pub fn valid_nonnegative(x: f64) -> bool {x.is_finite() && x >= 0.0}`
- 98: `pub fn validate_feature_input<T: Float>(input: &Tensor<T>, features: usize, name: &str) -> Result<()> {`
- 103: `pub fn flatten<T: Float>(input: &Tensor<T>) -> Result<Tensor<T>> {`
- 108: `pub fn validate_activation(activation: Activation) -> Result<()> {`

### `src/helper.rs`
- 1: `pub mod Helper{`
- 6: `const DBG_STR: &str = "";`
- 7: `const OK:i32 = 0;`
- 8: `const ERR:i32 = -1;`
- 12: `pub struct CLI{`
- 17: `pub fn Help(){`
- 23: `impl CLI{`
- 24: `pub fn new() -> Self{`
- 28: `pub fn Parse_Args(&mut self){`

### `src/layer.rs`
- 7: `pub enum Layer<T: Float> {`
- 45: `impl<T: Float> Layer<T> {`
- 47: `pub fn unwrapped(&self) -> &Self {`
- 55: `pub fn params(&self) -> Vec<Tensor<T>> {`
- 77: `pub fn param_count(&self) -> usize{`
- 83: `fn _param_cnt_helper(&self,cnt:&mut usize) {`
- 109: `pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 162: `pub fn output_size(&self, input_features: Option<usize>) -> Option<usize> {`
- 183: `pub fn input_size(&self) -> Option<usize>{`
- 205: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 292: `pub fn forward_graph(&mut self,input: &Comp<T>,training: bool,rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 509: `pub fn initialize<T: Float>(shape: &[usize],fan_in: usize,fan_out: usize,initializer: Initializer,rng: &mut Rng) -> Result<Tensor<T>> {`
- 537: `pub fn set_wt_b<T: Float>(weight: &mut Tensor<T>,bias: &mut Tensor<T>,params: &[Tensor<T>]) -> Result<()> {`
- 547: `fn unflatten<T: Float>(input: &Tensor<T>,layer: &Unflatten) -> Result<Tensor<T>> { Ok(input.reshape(&unflatten_shape(input.shape(),layer)?)?) }`
- 548: `fn unflatten_comp<T: Float>(input: &Comp<T>,layer: &Unflatten) -> Result<Comp<T>> { Ok(input.reshape(&unflatten_shape(&input.shape(),layer)?)?) }`
- 550: `fn unflatten_shape(shape: &[usize],layer: &Unflatten) -> Result<Vec<isize>> {`
- 560: `fn adaptive_pool1d<T: Float>(input: &Tensor<T>,output_size: usize,max: bool) -> Result<Tensor<T>> {`
- 575: `fn adaptive_pool2d<T: Float>(input: &Tensor<T>,output_size: (usize,usize),max: bool) -> Result<Tensor<T>> {`
- 597: `fn adaptive_pool1d_comp<T: Float>(input: &Comp<T>,output_size: usize,max: bool) -> Result<Comp<T>> {`
- 613: `fn adaptive_pool2d_comp<T: Float>(input: &Comp<T>,output_size: (usize,usize),max: bool) -> Result<Comp<T>> {`
- 636: `pub(crate) fn activate_tensor<T: Float>(x: &Tensor<T>,activation: Activation) -> Result<Tensor<T>> {`
- 658: `pub(crate) fn apply_activation<T: Float>(x: &Comp<T>, activation: Activation) -> Result<Comp<T>> {`

### `src/lib.rs`
- 1: `pub mod layers;`
- 2: `pub mod common;`
- 3: `pub mod layer;`
- 4: `pub mod loss;`
- 5: `pub mod nn;`
- 6: `pub mod optim;`

### `src/loss.rs`
- 5: `pub fn loss_comp<T: Float>(prediction: &Comp<T>,target: &Tensor<T>,loss: Loss) -> Result<Comp<T>> {`
- 76: `pub fn loss_and_gradient<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<(Tensor<T>, Tensor<T>)> {`
- 86: `pub fn metrics_loss_value<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<T> {`
- 100: `fn validate_unit_interval<T: Float>(target: &Tensor<T>, name: &str) -> Result<()> {`
- 105: `fn validate_categorical<T: Float>(prediction: &Comp<T>, target: &Tensor<T>) -> Result<()> {`
- 111: `pub fn one_hot<T: Float>(labels: &Tensor<i32>,classes: usize,device: Utilities::device::Device::Device) -> Result<Tensor<T>> {`

### `src/main.rs`
- 3: `mod helper;`
- 5: `fn main() {`

### `src/nn.rs`
- 6: `pub struct Sequential<T: Float> {`
- 13: `pub type NeuralNetwork<T> = Sequential<T>;`
- 14: `pub type NN<T> = Sequential<T>;`
- 16: `impl<T: Float> Default for Sequential<T> {`
- 17: `fn default() -> Self { Self::new() }`
- 20: `impl<T: Float> Sequential<T> {`
- 23: `pub fn new() -> Self { Self::new_on(Device::Cpu) }`
- 26: `pub fn new_on(device: Device) -> Self { Self {layers: Vec::new(),embedding: None,device,rng: Rng::seed(42)} }`
- 29: `pub fn new_from(layers:&[Layer<T>],tok_emb: Option<TokenEmbedding<T>>) -> Self{`
- 35: `pub fn set_seed(&mut self, seed: u64) {self.rng = Rng::seed(seed);}`
- 38: `pub fn layer_count(&self) -> usize {self.layers.len() + usize::from(self.embedding.is_some())}`
- 40: `pub fn is_empty(&self) -> bool {self.layers.is_empty() && self.embedding.is_none()}`
- 43: `pub fn layers(&self) -> &[Layer<T>] {&self.layers}`
- 46: `pub fn layers_mut(&mut self) -> &mut [Layer<T>] {&mut self.layers}`
- 49: `pub fn embedding(&self) -> Option<&TokenEmbedding<T>> {self.embedding.as_ref()}`
- 52: `pub fn device(&self) -> Device {self.device}`
- 55: `pub fn input_size(&self) -> Option<usize> {`
- 60: `pub fn output_size(&self) -> Option<usize> {`
- 85: `pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum()}`
- 88: `pub fn params(&self) -> Vec<Tensor<T>> {`
- 95: `pub fn set_parameters(&mut self, parameters: &[Tensor<T>]) -> Result<()> {`
- 124: `pub fn emplace_embedding(&mut self,vocabulary_size: usize,embedding_dim: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 131: `pub fn add_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self>{`
- 138: `pub fn attach_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self> {`
- 150: `pub fn add_layers(&mut self,layers: Vec<Layer<T>>) -> Result<&mut Self>{`
- 156: `pub fn add_layer(&mut self, layer: Layer<T>) -> Result<&mut Self> {`
- 243: `pub fn emplace_dense(&mut self,input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 248: `pub fn add_dense(&mut self,input_size: usize,output_size: usize) -> Result<&mut Self> {`
- 254: `pub fn append_dense(&mut self,layer: Dense<T>) -> Result<&mut Self>{`
- 261: `pub fn emplace_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 266: `pub fn add_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {`
- 272: `pub fn append_conv2d(&mut self,layer: Conv2d<T>) -> Result<&mut Self> {`
- 280: `pub fn emplace_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 285: `pub fn add_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {`
- 291: `pub fn append_conv1d(&mut self,layer: Conv1d<T>) -> Result<&mut Self> {`
- 298: `pub fn emplace_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 302: `pub fn add_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {`
- 307: `pub fn append_conv_transpose2d(&mut self,layer: ConvTranspose2d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose2d(layer)) }`
- 311: `pub fn emplace_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {`
- 315: `pub fn add_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {`
- 320: `pub fn append_conv_transpose1d(&mut self,layer: ConvTranspose1d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose1d(layer)) }`
- 324: `pub fn emplace_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }`
- 326: `pub fn add_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }`
- 328: `pub fn append_dropout(&mut self, layer: Dropout) -> Result<&mut Self> {self.add_layer(Layer::Dropout(layer)) }`
- 332: `pub fn emplace_layer_norm(&mut self, features: usize, epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,epsilon,self.device)?)) }`
- 334: `pub fn add_layer_norm(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,T::from_f32(1e-5),self.device)?)) }`
- 336: `pub fn append_layer_norm(&mut self,layer: LayerNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(layer)) }`
- 340: `pub fn emplace_rms_norm(&mut self,features: usize,epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,epsilon,self.device)?)) }`
- 342: `pub fn add_rms_norm(&mut self,features: usize) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,T::from_f32(1e-5),self.device)?)) }`
- 344: `pub fn append_rms_norm(&mut self,layer: RMSNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(layer)) }`
- 348: `pub fn emplace_batch_norm1d(&mut self,features: usize,epsilon: T,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,epsilon,momentum,self.device)?)) }`
- 350: `pub fn add_batch_norm1d(&mut self,features: usize,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,T::from_f32(1e-5),momentum,self.device)?)) }`
- 352: `pub fn append_batch_norm1d(&mut self,layer: BatchNorm1d<T>) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(layer)) }`
- 356: `pub fn emplace_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) }`
- 358: `pub fn add_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) }`
- 360: `pub fn append_prelu(&mut self,layer: PRelu<T>) -> Result<&mut Self> { self.add_layer(Layer::PRelu(layer)) }`
- 365: `pub fn emplace_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }`
- 367: `pub fn add_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }`
- 369: `pub fn append_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }`
- 373: `pub fn emplace_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }`
- 375: `pub fn add_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }`
- 377: `pub fn append_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }`
- 381: `pub fn emplace_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }`
- 383: `pub fn add_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }`
- 385: `pub fn append_identity(&mut self,layer: Identity) -> Result<&mut Self> { self.add_layer(Layer::Identity(layer)) }`
- 390: `pub fn emplace_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }`
- 392: `pub fn add_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }`
- 394: `pub fn append_unflatten(&mut self,layer: Unflatten) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(layer)) }`
- 398: `pub fn emplace_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}`
- 400: `pub fn add_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}`
- 402: `pub fn append_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}`
- 406: `pub fn emplace_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }`
- 408: `pub fn add_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }`
- 410: `pub fn append_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }`
- 414: `pub fn emplace_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }`
- 416: `pub fn add_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }`
- 418: `pub fn append_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }`
- 422: `pub fn emplace_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }`
- 424: `pub fn add_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }`
- 426: `pub fn append_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }`
- 430: `pub fn emplace_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }`
- 432: `pub fn add_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }`
- 434: `pub fn append_max_pool1d(&mut self,layer: MaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(layer)) }`
- 439: `pub fn emplace_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,count_pad)?)) }`
- 441: `pub fn add_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,true)?)) }`
- 443: `pub fn append_avg_pool1d(&mut self,layer: AvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(layer)) }`
- 447: `pub fn emplace_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }`
- 449: `pub fn add_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }`
- 451: `pub fn append_max_pool2d(&mut self,layer: MaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(layer)) }`
- 455: `pub fn emplace_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,count_pad)?)) }`
- 457: `pub fn add_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,true)?)) }`
- 459: `pub fn append_avg_pool2d(&mut self,layer: AvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(layer)) }`
- 463: `pub fn emplace_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }`
- 465: `pub fn add_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }`
- 467: `pub fn append_adaptive_max_pool1d(&mut self,layer: AdaptiveMaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(layer)) }`
- 471: `pub fn emplace_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }`
- 473: `pub fn add_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }`
- 475: `pub fn append_adaptive_avg_pool1d(&mut self,layer: AdaptiveAvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(layer)) }`
- 479: `pub fn emplace_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }`
- 481: `pub fn add_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }`
- 483: `pub fn append_adaptive_max_pool2d(&mut self,layer: AdaptiveMaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(layer)) }`
- 487: `pub fn emplace_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }`
- 489: `pub fn add_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }`
- 491: `pub fn append_adaptive_avg_pool2d(&mut self,layer: AdaptiveAvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(layer)) }`
- 496: `pub fn emplace_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }`
- 498: `pub fn add_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }`
- 500: `pub fn append_residual(&mut self, layer: ResidualBlock<T>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(layer))) }`
- 504: `pub fn emplace_lstm(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Lstm(Lstm::new(input_size,hidden_size,initializer,rng,self.device)?)) }`
- 507: `pub fn add_lstm(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {`
- 513: `pub fn append_lstm(&mut self,layer: Lstm<T>) -> Result<&mut Self> { self.add_layer(Layer::Lstm(layer)) }`
- 517: `pub fn emplace_gru(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Gru(Gru::new(input_size,hidden_size,initializer,rng,self.device)?)) }`
- 520: `pub fn add_gru(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {`
- 526: `pub fn append_gru(&mut self,layer: Gru<T>) -> Result<&mut Self> { self.add_layer(Layer::Gru(layer)) }`
- 530: `pub fn add_attention(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Attention(Attention::new())) }`
- 535: `pub fn emplace_multihead_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,r`
- 537: `pub fn emplace_mh_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,rng,self`
- 540: `pub fn add_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 545: `pub fn add_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 551: `pub fn add_causal_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 556: `pub fn add_causal_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {`
- 562: `pub fn append_multihead_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }`
- 564: `pub fn append_mh_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }`
- 568: `pub fn add_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {`
- 573: `pub fn add_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {`
- 579: `pub fn add_sinusoidal_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }`
- 581: `pub fn add_sin_encoder(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }`
- 584: `pub fn add_rotary_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new())) }`
- 586: `pub fn add_rope(&mut self, base: f64) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new_with_base(base)?)) }`
- 589: `pub fn emplace_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new`
- 591: `pub fn emplace_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_d`
- 594: `pub fn append_transformer_encoder(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }`
- 596: `pub fn append_transformer(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }`
- 600: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 608: `pub fn predict(&self, input: &Tensor<T>) -> Result<Tensor<T>> { self.forward(input) }`
- 611: `pub fn predict_classes(&self, input: &Tensor<T>) -> Result<Tensor<i32>> {`
- 617: `pub fn accuracy(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<f64> {`
- 624: `pub fn forward_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {`
- 633: `pub fn predict_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> { self.forward_tokens(token_ids) }`
- 636: `pub fn train_on_batch(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {`
- 642: `pub fn train_tokens_on_batch(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {`
- 668: `fn train_graph_on_batch(&mut self,mut graph: Comp<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,mut param_comps: Vec<Comp<T>>) -> Result<T> {`
- 693: `pub fn fit(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, None) }`
- 696: `pub fn fit_with(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {`
- 721: `pub fn fit_with_sched(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, `
- 724: `pub fn fit_tok_with(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {`
- 758: `pub fn fit_tok(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_with(token_ids, target, loss, optim, options, None) }`
- 762: `pub fn fit_tok_classidx_with(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {`
- 769: `pub fn fit_tok_classidx(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_classidx_with(token_ids,labels,Loss::CategoricalCrossEntropy,optim,opt`
- 773: `pub fn fit_classidx_with(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> {`
- 780: `pub fn fit_classidx(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_classidx_with(input,labels,Loss::CategoricalCrossEntropy,optim,options) }`
- 784: `pub fn fit_classidx_with_sched(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> {`
- 790: `pub fn eval_classidx(&self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss) -> Result<T> {`
- 797: `pub fn eval(&self, input: &Tensor<T>, target: &Tensor<T>, loss: Loss) -> Result<T> {`
- 803: `pub fn validate_input(&self, input: &Tensor<T>) -> Result<()> {`
- 811: `pub fn validate_dataset_pair(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<()> {`

### `src/optim.rs`
- 6: `pub enum  LrSched{`
- 17: `pub struct LrScheduler<T: Float> {`
- 23: `impl<T: Float> LrScheduler<T> {`
- 24: `pub fn new(schedule: LrSched, base_lr: T) -> Result<Self> {`
- 34: `pub fn step_decay(base_lr: T, step_size: usize, gamma: f64) -> Result<Self> { Self::new(LrSched::Step { step_size, gamma },base_lr) }`
- 35: `pub fn exponential(base_lr: T, gamma: f64) -> Result<Self> { Self::new(LrSched::Exponential { gamma },base_lr) }`
- 36: `pub fn cosine_annealing(lr: T,steps: usize,lb_lr: T) -> Result<Self> { Self::new(LrSched::CosineAnnealing {steps,lb_lr:lb_lr.to_f64()},lr) }`
- 37: `pub fn schedule(&self) -> LrSched { self.schedule }`
- 38: `pub fn last_epoch(&self) -> Option<usize> { self.last_epoch}`
- 40: `pub fn step(&mut self, epoch: usize,optimizer: &mut Optimizer<T>) -> Result<T> {`
- 58: `pub enum OptimizerKind {`
- 69: `pub struct Optimizer<T: Float> {`
- 78: `impl<T: Float> Optimizer<T> {`
- 81: `pub fn sgd(lr: T) -> Result<Self> { Self::new(lr, OptimizerKind::Sgd) }`
- 82: `pub fn momentum(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Momentum { momentum }) }`
- 83: `pub fn nesterov(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Nesterov { momentum }) }`
- 84: `pub fn rmsprop(lr: T, rho: f64, epsilon: f64) -> Result<Self> { Self::new(lr, OptimizerKind::RmsProp { rho, epsilon }) }`
- 85: `pub fn adam(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adam {beta1: 0.9,beta2: 0.999,epsilon: 1e-8}) }`
- 86: `pub fn adamw(lr: T, weight_decay: f64) -> Result<Self> { Self::new(lr,OptimizerKind::AdamW {beta1: 0.9,beta2: 0.999,epsilon: 1e-8,weight_decay}) }`
- 87: `pub fn adagrad(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adagrad {epsilon: 1e-10,lr_decay: 0.0,weight_decay: 0.0,initial_accumulator: 0.0}) }`
- 88: `pub fn adadelta(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adadelta {rho: 0.9,epsilon: 1e-6}) }`
- 90: `pub fn new(lr: T, kind: OptimizerKind) -> Result<Self> {`
- 104: `pub fn reset(&mut self) {`
- 110: `pub fn step_count(&self) -> usize { self.step}`
- 112: `pub fn set_lr(&mut self, lr: T) -> Result<()> {`
- 118: `pub fn with_grad_clip(mut self, max_norm: T) -> Result<Self> {`
- 124: `pub fn update(&mut self, params: &mut [Tensor<T>], grads: &[Tensor<T>]) -> Result<()> {`

### `src/layers/attention.rs`
- 15: `pub struct Attention;`
- 16: `pub type SelfAttention = Attention;`
- 18: `impl Attention {`
- 20: `pub fn new() -> Self { Self }`
- 23: `pub fn forward<T: Float>(&self, query: &Tensor<T>, key: &Tensor<T>, value: &Tensor<T>) -> Result<Tensor<T>> { Ok(Self::forward_graph(&Comp::constant(query.clone()), &Comp::constant(key.clone()), &Comp::constant(value.clone()))?.data()) }`
- 26: `pub fn forward_graph<T: Float>(query: &Comp<T>, key: &Comp<T>, value: &Comp<T>) -> Result<Comp<T>> {`
- 37: `pub fn param_count(&self) -> usize { 0 }`
- 43: `pub struct MultiHeadAttention<T: Float> {`
- 52: `pub type MultiheadAttention<T> = MultiHeadAttention<T>;`
- 53: `pub type MHAttention<T> = MultiHeadAttention<T>;`
- 54: `pub type MHA<T> = MultiHeadAttention<T>;`
- 56: `impl<T: Float> MultiHeadAttention<T> {`
- 58: `pub fn new(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, false) }`
- 61: `pub fn new_causal(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, true) }`
- 63: `fn new_with_causal(embed_dim: usize, n_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device, causal: bool) -> Result<Self> {`
- 70: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }`
- 73: `pub fn forward_graph(&self, input: &Comp<T>) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 78: `pub fn forward_graph_with_rope(&self, input: &Comp<T>, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 115: `pub fn params(&self) -> Vec<Tensor<T>> { [&self.q, &self.k, &self.v, &self.output].into_iter().flat_map(|d| [d.weights.clone(), d.bias.clone()]).collect() }`
- 118: `pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 125: `pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }`
- 130: `pub struct TransformerEncoderLayer<T: Float> {`
- 140: `pub type TransformerLayer<T> = TransformerEncoderLayer<T>;`
- 141: `pub type TransformerBlock<T> = TransformerEncoderLayer<T>;`
- 142: `pub type Transformer<T> = TransformerEncoderLayer<T>;`
- 144: `impl<T: Float> TransformerEncoderLayer<T> {`
- 147: `pub fn new(embed_dim: usize, num_heads: usize, ffn_dim: usize, dropout: f64, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> {`
- 154: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()), false, &mut Rng::seed(0))?.0.data()) }`
- 158: `pub fn forward_graph(&self, input: &Comp<T>, training: bool, rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 163: `pub fn forward_graph_with_rope(&self, input: &Comp<T>, training: bool, rng: &mut Rng, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {`
- 179: `pub fn params(&self) -> Vec<Tensor<T>> {`
- 186: `pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 196: `pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }`
- 199: `fn validate<T: Float>(input: &Comp<T>, features: usize, name: &str) -> Result<()> { if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != features { return Err(invalid(format!("{name} expects [batch, idx, {features}], got {:?`
- 201: `fn dense_graph<T: Float>(input: &Comp<T>, dense: &Dense<T>) -> Result<(Comp<T>, Comp<T>, Comp<T>)> {`
- 206: `fn layer_norm_graph<T: Float>(input: &Comp<T>, norm: &LayerNorm<T>, params: &mut Vec<Comp<T>>) -> Result<Comp<T>> {`
- 212: `fn apply_dropout<T: Float>(input: &Comp<T>, probability: f64, training: bool, rng: &mut Rng) -> Result<Comp<T>> {`
- 220: `fn set_norm<T: Float>(norm: &mut LayerNorm<T>, params: &[Tensor<T>]) -> Result<()> {`

### `src/layers/basic.rs`
- 8: `pub struct Identity;`
- 10: `impl Identity {`
- 13: `pub fn new() -> Self { Self }`
- 16: `pub fn param_count(&self) -> usize { 0 }`
- 21: `pub struct Unflatten {`
- 26: `impl Unflatten {`
- 29: `pub fn new(dim: isize,unflattened_size: Vec<usize>) -> Result<Self> {`
- 35: `pub fn param_count(&self) -> usize { 0 }`
- 40: `pub struct Dense<T: Float> {`
- 45: `pub type Linear<T> = Dense<T>;`
- 47: `impl<T: Float> Dense<T> {`
- 50: `pub fn new(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<Self> { Self::new_on(input_size,output_size,activation,initializer,rng,Device::Cpu) }`
- 53: `pub fn new_on(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> { Self::new_with_initializers(input_size,output_size,activation,initializer,Initializer::Zeros,`
- 56: `pub fn input_size(&self) -> usize { self.weights.shape()[0]}`
- 59: `pub fn output_size(&self) -> usize { self.weights.shape()[1]}`
- 62: `pub fn param_count(&self) -> usize{ (1 + self.input_size()) * self.output_size() }`
- 65: `pub fn new_with_initializers(input_size: usize,output_size: usize,activation: Activation,weight_init: Initializer,bias_init: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 74: `pub fn to_device(&mut self,dev: Device) -> Result<()>{`
- 81: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 88: `pub fn set_params(&mut self, weights: Tensor<T>, bias: Tensor<T>) -> Result<()> {`
- 99: `pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()>{`
- 112: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 121: `pub struct LayerNorm<T: Float> {`
- 128: `impl<T: Float> LayerNorm<T> {`
- 131: `pub fn new(features: usize, epsilon: T, device: Device) -> Result<Self> {`
- 137: `pub fn set_params(&mut self,features: usize,epsilon: T) {`
- 145: `pub fn to_device(&mut self,dev:Device) -> Result<()>{`
- 152: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 159: `pub fn input_size(&self) -> usize {self.features}`
- 162: `pub fn output_size(&self) -> usize {self.features}`
- 165: `pub fn param_count(&self) -> usize {self.features * 2}`
- 170: `pub struct BatchNorm1d<T: Float> {`
- 179: `pub type BatchNorm<T> = BatchNorm1d<T>;`
- 180: `pub type BatchNorm1D<T> = BatchNorm1d<T>;`
- 182: `impl<T: Float> BatchNorm1d<T> {`
- 185: `pub fn new(features: usize, epsilon: T, momentum: T, device: Device) -> Result<Self> {`
- 191: `pub fn to_device(&mut self,dev:Device) -> Result<()>{`
- 200: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 207: `pub fn input_size(&self) -> usize {self.features}`
- 210: `pub fn output_size(&self) -> usize {self.features}`
- 213: `pub fn param_count(&self) -> usize { self.features * 2}`
- 219: `pub struct Dropout {`
- 223: `impl Dropout {`
- 226: `pub fn new(probability: f64) -> Result<Self> {`
- 232: `pub fn with_prob(mut self,probability: f64) -> Self{`
- 238: `pub fn param_count(&self) -> usize { 0 }`
- 244: `pub struct ResidualBlock<T: Float> {`
- 247: `pub type Skip<T> = ResidualBlock<T>;`
- 248: `pub type Residual<T> = ResidualBlock<T>;`
- 250: `impl<T: Float> ResidualBlock<T> {`
- 253: `pub fn new(layers: Vec<Layer<T>>) -> Result<Self> {`
- 259: `pub fn param_count(&self) -> usize { 0 }`
- 264: `pub struct PRelu<T: Float> {`
- 268: `pub type Prelu<T> = PRelu<T>;`
- 270: `impl<T: Float> PRelu<T> {`
- 273: `pub fn new(features: usize, device: Device) -> Result<Self> {`
- 279: `pub fn to_device(&mut self,dev: Device) -> Result<()>{`
- 285: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 291: `pub fn param_count(&self) -> usize{ self.features }`
- 296: `pub struct RmsNorm<T: Float> {`
- 301: `pub type RMSNorm<T> = RmsNorm<T>;`
- 303: `impl<T: Float> RmsNorm<T> {`
- 306: `pub fn new(features: usize,epsilon: T,device: Device) -> Result<Self> {`
- 312: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 318: `pub fn with_device(mut self,dev: Device) -> Result<Self> {`
- 324: `pub fn set_params(&mut self,weight: Tensor<T>) -> Result<()> {`
- 332: `pub fn param_count(&self) -> usize { self.features }`

### `src/layers/cnn.rs`
- 10: `pub struct Conv2d<T: Float> {`
- 20: `pub type Conv2D<T> = Conv2d<T>;`
- 22: `impl<T: Float> Conv2d<T> {`
- 24: `pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 35: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 41: `pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 51: `pub fn set_params(&mut self, weight:Tensor<T>,bias:Tensor<T>) -> Result<()> {`
- 61: `pub fn sym_stride(&mut self,stride:usize) {`
- 66: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 71: `pub fn sym_pad(&mut self,padding:usize) {`
- 76: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 82: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 88: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 94: `pub fn to_device(&mut self,dev:Device) -> Result<()>{`
- 101: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 108: `pub fn with_stride(mut self,stride: (usize, usize)) -> Self{`
- 114: `pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }`
- 121: `pub struct Conv1d<T: Float> {`
- 131: `pub type Conv1D<T> = Conv1d<T>;`
- 133: `impl<T: Float> Conv1d<T> {`
- 136: `pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 145: `pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 154: `pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {`
- 164: `pub fn set_params(&mut self, weight:Tensor<T>,bias: Tensor<T>) -> Result<()> {`
- 174: `pub fn with_stride(mut self,stride: usize) -> Self{`
- 180: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 187: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 194: `pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel_size + 1) }`
- 200: `pub struct MaxPool2d {`
- 205: `pub type MaxPool2D = MaxPool2d;`
- 207: `impl MaxPool2d {`
- 210: `pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<Self> {`
- 216: `pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{`
- 222: `pub fn with_stride(mut self,stride: (usize, usize)) -> Self{`
- 229: `pub fn with_padding(mut self,padding: (usize, usize)) -> Self{`
- 235: `pub fn sym_stride(&mut self,stride:usize) {`
- 240: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 245: `pub fn sym_pad(&mut self,padding:usize) {`
- 250: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 256: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 262: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 268: `pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>){`
- 284: `pub fn param_count(&self) -> usize { 0 }`
- 289: `pub struct AvgPool2d {`
- 295: `pub type AvgPool2D = AvgPool2d;`
- 297: `impl AvgPool2d {`
- 299: `pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<Self> {`
- 305: `pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{`
- 311: `pub fn with_stride(mut self,stride: (usize, usize)) -> Self{`
- 317: `pub fn with_padding(mut self,padding: (usize, usize)) -> Self{`
- 323: `pub fn with_pad_count(mut self) -> Self{`
- 329: `pub fn sym_stride(&mut self,stride:usize) {`
- 334: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 339: `pub fn sym_pad(&mut self,padding:usize) {`
- 344: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 350: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 356: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 362: `pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>,count_pad:Option<bool>){`
- 382: `pub fn param_count(&self) -> usize { 0 }`
- 388: `pub struct MaxPool1d {`
- 393: `pub type MaxPool1D = MaxPool1d;`
- 395: `impl MaxPool1d {`
- 398: `pub fn new(kernel_size: usize, stride: usize, padding: usize) -> Result<Self> {`
- 404: `pub fn with_kernel(mut self,kernel: usize) -> Self{`
- 410: `pub fn with_stride(mut self,stride: usize) -> Self{`
- 416: `pub fn with_padding(mut self,padding: usize) -> Self{`
- 422: `pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>){`
- 438: `pub fn param_count(&self) -> usize { 0 }`
- 442: `pub struct AvgPool1d {`
- 448: `pub type AvgPool1D = AvgPool1d;`
- 450: `impl AvgPool1d {`
- 452: `pub fn new(kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<Self> {`
- 458: `pub fn with_kernel(mut self,kernel: usize) -> Self{`
- 464: `pub fn with_stride(mut self,stride: usize) -> Self{`
- 470: `pub fn with_padding(mut self,padding: usize) -> Self{`
- 476: `pub fn with_pad_count(mut self) -> Self{`
- 482: `pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>,pad_count: Option<bool>){`
- 502: `pub fn param_count(&self) -> usize { 0 }`
- 508: `pub struct ConvTranspose2d<T: Float> {`
- 518: `pub type ConvTranspose2D<T> = ConvTranspose2d<T>;`
- 520: `impl<T: Float> ConvTranspose2d<T> {`
- 523: `pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 534: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {`
- 541: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 551: `pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }`
- 554: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 561: `pub fn with_device(mut self,dev: Device) -> Result<Self> {`
- 568: `pub fn with_stride(mut self,stride: (usize,usize)) -> Self { self.stride = stride; self }`
- 571: `pub fn sym_stride(&mut self,stride:usize) {`
- 576: `pub fn sym_kernel(&mut self,kernel:usize) {`
- 581: `pub fn sym_pad(&mut self,padding:usize) {`
- 586: `pub fn with_sym_stride(mut self,stride:usize) -> Self{`
- 592: `pub fn with_sym_kernel(mut self,kernel:usize) -> Self{`
- 598: `pub fn with_sym_pad(mut self,padding:usize) -> Self{`
- 604: `pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }`
- 608: `pub struct ConvTranspose1d<T: Float> {`
- 618: `pub type ConvTranspose1D<T> = ConvTranspose1d<T>;`
- 620: `impl<T: Float> ConvTranspose1d<T> {`
- 623: `pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 632: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {`
- 641: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 651: `pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }`
- 654: `pub fn to_device(&mut self,dev: Device) -> Result<()> {`
- 661: `pub fn with_device(mut self,dev: Device) -> Result<Self> {`
- 668: `pub fn with_stride(mut self,stride: usize) -> Self { self.stride = stride; self }`
- 671: `pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel_size + 1) }`
- 675: `pub struct AdaptiveMaxPool1d {`
- 678: `pub type AdaptiveMaxPool1D = AdaptiveMaxPool1d;`
- 680: `impl AdaptiveMaxPool1d {`
- 683: `pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }`
- 686: `pub fn param_count(&self) -> usize { 0 }`
- 690: `pub struct AdaptiveAvgPool1d {`
- 693: `pub type AdaptiveAvgPool1D = AdaptiveAvgPool1d;`
- 695: `impl AdaptiveAvgPool1d {`
- 698: `pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }`
- 701: `pub fn param_count(&self) -> usize { 0 }`
- 705: `pub struct AdaptiveMaxPool2d {`
- 708: `pub type AdaptiveMaxPool2D = AdaptiveMaxPool2d;`
- 710: `impl AdaptiveMaxPool2d {`
- 713: `pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }`
- 716: `pub fn param_count(&self) -> usize { 0 }`
- 720: `pub struct AdaptiveAvgPool2d { pub output_size: (usize, usize) }`
- 721: `pub type AdaptiveAvgPool2D = AdaptiveAvgPool2d;`
- 722: `impl AdaptiveAvgPool2d {`
- 725: `pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }`
- 728: `pub fn param_count(&self) -> usize { 0 }`
- 731: `pub fn validate_pool(kernel: (usize, usize), stride: (usize, usize)) -> Result<()> { if kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 {Err(invalid("Pooling kernel and stride dims must be positive"))} else {Ok(())} }`
- 732: `pub fn validate_conv1d_input<T: Float>(input: &Tensor<T>, channels: usize) -> Result<()> { if input.ndim() != 3 || input.shape()[1] != channels { return Err(invalid(format!("Conv1d expected [batch, {channels}, len], got {:?}",input.shape())`

### `src/layers/mod.rs`
- 1: `pub mod basic;`
- 2: `pub mod cnn;`
- 3: `pub mod rnn;`
- 4: `pub mod spec;`
- 5: `pub mod attention;`
- 6: `pub mod positional;`

### `src/layers/positional.rs`
- 8: `pub struct SinusoidalPositionalEncoding;`
- 9: `pub type PositionalEncoding = SinusoidalPositionalEncoding;`
- 10: `pub type PosEncoder = SinusoidalPositionalEncoding;`
- 11: `pub type SinePosEncoder = SinusoidalPositionalEncoding;`
- 13: `impl SinusoidalPositionalEncoding {`
- 14: `pub fn new() -> Self { Self }`
- 16: `pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 23: `pub fn encode<T: Float>(seq_len: usize, embed_dim: usize, device: Device) -> Result<Tensor<T>> {`
- 37: `pub fn param_count(&self) -> usize { 0 }`
- 44: `pub struct RotaryPositionalEncoding {`
- 48: `pub type RotaryEncoding = RotaryPositionalEncoding;`
- 49: `pub type RotEncoder = RotaryPositionalEncoding;`
- 50: `pub type Rope = RotaryPositionalEncoding;`
- 51: `pub type RoPE = RotaryPositionalEncoding;`
- 53: `impl RotaryPositionalEncoding {`
- 54: `pub fn new() -> Self { Self { base: 10_000.0 } }`
- 56: `pub fn new_with_base(base: f64) -> Result<Self> {`
- 61: `pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {`
- 69: `pub fn encode<T: Float>(seq_len: usize,embed_dim: usize,device: Device) -> Result<Tensor<T>> {Self::encode_with_base(seq_len, embed_dim, 10_000.0, device)}`
- 71: `pub fn encode_with_base<T: Float>(seq_len: usize,embed_dim: usize,base: f64,device: Device) -> Result<Tensor<T>> {`
- 91: `pub fn forward_graph<T: Float>(&self,input: &Tensors::autograd::Comp<T>) -> Result<Tensors::autograd::Comp<T>> {`
- 100: `pub fn param_count(&self) -> usize { 0 }`
- 103: `impl Default for RotaryPositionalEncoding { fn default() -> Self { Self::new() }}`
- 105: `fn validate_rope_input(shape: &[usize]) -> Result<()> {`
- 112: `fn rotate<T: Float>(input: &Tensor<T>,factors: &Tensor<T>,inverse: bool) -> Tensors::error::Result<Tensor<T>> {`

### `src/layers/rnn.rs`
- 9: `pub struct Lstm<T: Float> {`
- 17: `pub type LSTM<T> = Lstm<T>;`
- 19: `impl<T: Float> Lstm<T> {`
- 22: `pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 32: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }`
- 43: `pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {`
- 72: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 84: `pub fn to_device(&mut self,device: Device) -> Result<()> {`
- 93: `pub fn param_count(&self) -> usize { self.hidden_sz * 4 * (self.input_sz + self.hidden_sz + 2) }`
- 99: `pub struct Gru<T: Float> {`
- 107: `pub type GRU<T> = Gru<T>;`
- 109: `impl<T: Float> Gru<T> {`
- 112: `pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 122: `pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }`
- 133: `pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {`
- 162: `pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {`
- 174: `pub fn to_device(&mut self,device: Device) -> Result<()> {`
- 183: `pub fn param_count(&self) -> usize { self.hidden_sz * 3 * (self.input_sz + self.hidden_sz + 2) }`

### `src/layers/spec.rs`
- 9: `pub struct TokenEmbedding<T: Float> {`
- 14: `pub type TokenEmbed<T> = TokenEmbedding<T>;`
- 15: `pub type TokenEmbedder<T> = TokenEmbedding<T>;`
- 17: `impl<T: Float> TokenEmbedding<T> {`
- 20: `pub fn new(vocab_sz: usize,embed_dim: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {`
- 27: `pub fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {`
- 36: `pub fn to_device(&mut self,dev: Device) -> Result<()>{`
- 42: `pub fn with_device(mut self,dev: Device) -> Result<Self>{`
- 49: `pub fn validate_token_indices(token_ids: &Tensor<i32>, vocab_sz: usize) -> Result<Vec<usize>> {`

## Complete included file contents

Each file below is included in full as UTF-8 text. SHA-256 refers to the original file before any secret-like values are redacted.

### `.gitignore`

- 13 bytes; 2 lines; SHA-256 `2c3ba092a9930754abd61d191fc0aef1c9d9cf8c3b03a4551e5bcd65950781c3`.

```text
target/
.env
```

### `Cargo.toml`

- 187 bytes; 9 lines; SHA-256 `fb0fed446f8506755dd773588a041d6c41b9b9a756d7441f2311da4b8d6f1289`.

```toml
[package]
name = "NeuralNets"
version = "0.1.0"
edition = "2024"

[dependencies]
Tensors = { path = "../Tensors" }
Utilities = { path = "../Utilities" }
Metrics = { path = "../Metrics" }
```

### `docker-compose.yml`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```yaml

```

### `docs/basic-layers.md`

- 4,123 bytes; 40 lines; SHA-256 `c07374f9a4d63b30bed9f86bda51e91e2d4e191b7769b7e7976a5fee2d77173f`.

````md
# Basic layers

Basic layers are defined in `layers::basic` and re-exported from `layers`. Feature-wise layers operate on tensors whose last dimension is the feature width (usually `[batch, features]`); higher ranks are accepted by dense, layer norm, RMS norm, and PReLU where the implementation supports them.

## Types and signatures

| Type (aliases) | Construction and public methods |
| --- | --- |
| `Identity` | `Identity::new() -> Self`; `param_count(&self) -> usize` (always zero). Forward returns the input unchanged. |
| `Unflatten` | Fields `dim: isize`, `unflattened_size: Vec<usize>`; `new(dim, unflattened_size) -> Result<Self>`; `param_count()`. The replacement dimensions must be nonempty and nonzero. |
| `Dense<T>` (`Linear<T>`) | Fields `weights`, `bias`, `activation`; constructors `new(input_size, output_size, activation, initializer, rng)`, `new_on(..., device)`, `new_with_initializers(input_size, output_size, activation, weight_init, bias_init, rng, device)`; `input_size()`, `output_size()`, `param_count()`, `to_device(&mut self, device)`, `with_device(self, device)`, `set_params(weights, bias)`, `set_parameters(&[Tensor<T>])`, `forward(&Tensor<T>)`. |
| `LayerNorm<T>` | Fields `features`, `weight`, `bias`, `epsilon`; `new(features, epsilon, device)`, `set_params(&mut self, features, epsilon)`, `to_device`, `with_device`, `input_size`, `output_size`, `param_count`. `set_params` resets affine values to ones/zeros. |
| `BatchNorm1d<T>` (`BatchNorm<T>`, `BatchNorm1D<T>`) | Fields `features`, `weight`, `bias`, `running_mean`, `running_var`, `epsilon`, `momentum`; `new(features, epsilon, momentum, device)`, `to_device`, `with_device`, `input_size`, `output_size`, `param_count`. Forward requires exactly `[batch, features]` and uses the running statistics. |
| `Dropout` | Field `probability`; `new(probability) -> Result<Self>`, `with_prob(self, probability) -> Self`, `param_count()`. `new` requires finite `0 <= probability < 1`; `with_prob` directly assigns without revalidation. Note: dispatch currently applies identity and does not mask values. |
| `ResidualBlock<T>` (`Skip<T>`, `Residual<T>`) | Field `layers: Vec<Layer<T>>`; `new(layers) -> Result<Self>`, `param_count()`. Forward runs its child layers and adds their result to the original input; shape must permit the residual addition. |
| `PRelu<T>` (`Prelu<T>`) | Fields `features`, `weight`; `new(features, device)`, `to_device`, `with_device`, `param_count`. The learned negative slope is per feature. |
| `RmsNorm<T>` (`RMSNorm<T>`) | Fields `features`, `weight`, `epsilon`; `new(features, epsilon, device)`, `to_device`, `with_device`, `set_params(weight)`, `param_count`. |

The aliases are type aliases, so they have the same constructors and methods as their canonical type. For all device-aware constructors, `Device` is `Utilities::device::Device::Device` and `Rng` is `Utilities::random::Random::Rng`.

## Dense example

```rust
use NeuralNets::{Activation, Initializer};
use NeuralNets::layers::basic::Dense;
use Tensors::dtype::F32;
use Utilities::{device::Device::Device, random::Random::Rng};

let mut rng = Rng::seed(5);
let layer = Dense::<F32>::new_on(4, 2, Activation::Relu, Initializer::He, &mut rng, Device::Cpu)?;
let scores = layer.forward(&input)?; // input shape: [batch, 4]
```

## Normalization and device movement

`LayerNorm::new(features, epsilon, device)` and `RmsNorm::new(features, epsilon, device)` initialize scales to one and offsets (where present) to zero. `BatchNorm1d::new` similarly initializes running mean to zero and running variance to one. Each provides `to_device(&mut self, device) -> Result<()>` and consuming `with_device(self, device) -> Result<Self>` to move parameters. Keep model inputs and parameters on the same device.

## Parameter ordering

`Dense` exposes `[weights, bias]`; `LayerNorm` and `BatchNorm1d` expose `[weight, bias]`; `RmsNorm` and `PRelu` expose `[weight]`. `ResidualBlock` concatenates child parameter sequences in layer order. The public tensor fields can be modified directly, but doing so bypasses shape/device checks; prefer the setter methods.
````

### `docs/cnn.md`

- 4,819 bytes; 47 lines; SHA-256 `6e0c4dd77e375add0a56dd3ed7a0907c97d92855a17dd7efc845726bc8bc088d`.

````md
# Convolution and pooling

CNN APIs are in `layers::cnn` and re-exported through `layers`. Convolutions use channel-first layouts: Conv1d input is `[batch, in_channels, length]`; Conv2d input is `[batch, in_channels, height, width]`.

## Convolution layers

| Type (aliases) | Constructor | Other public methods |
| --- | --- | --- |
| `Conv1d<T>` (`Conv1D<T>`) | `new(in_channels, out_channels, kernel_size, stride, padding, activation, initializer, rng, device) -> Result<Self>` | `forward(input)`, `set_parameters(&[weight,bias])`, `set_params(weight,bias)`, `with_stride`, `to_device`, `with_device`, `param_count`. Fields include channels, kernel/stride/padding, weights, bias, activation. |
| `Conv2d<T>` (`Conv2D<T>`) | `new(in_channels, out_channels, kernel: (usize,usize), stride, padding, activation, initializer, rng, device) -> Result<Self>` | `forward`, `set_parameters`, `set_params`, `sym_stride`, `sym_kernel`, `sym_pad`, `with_sym_stride`, `with_sym_kernel`, `with_sym_pad`, `with_stride`, `to_device`, `with_device`, `param_count`. |
| `ConvTranspose1d<T>` (`ConvTranspose1D<T>`) | `new(in_channels, out_channels, kernel_size, stride, padding, activation, initializer, rng, device) -> Result<Self>` | `forward`, `set_parameters`, `set_params`, `with_stride`, `to_device`, `with_device`, `param_count`. |
| `ConvTranspose2d<T>` (`ConvTranspose2D<T>`) | `new(in_channels, out_channels, kernel, stride, padding, activation, initializer, rng, device) -> Result<Self>` | `forward`, `set_parameters`, `set_params`, `with_stride`, `sym_stride`, `sym_kernel`, `sym_pad`, `with_sym_stride`, `with_sym_kernel`, `with_sym_pad`, `to_device`, `with_device`, `param_count`. |

For all convolution constructors, `rng` is `&mut Utilities::random::Random::Rng`, and `device` is `Utilities::device::Device::Device`. Weights and bias can also be set using the explicit methods; tensor count, shape, and device must match the layer. The `param_count` values include weights and biases.

## Fixed pooling

| Type (aliases) | Constructor and fields | Configuration methods |
| --- | --- | --- |
| `MaxPool1d` (`MaxPool1D`) | `new(kernel_size, stride, padding) -> Result<Self>`; public fields `kernel_size`, `stride`, `padding`. | `with_kernel`, `with_stride`, `with_padding`, `set_params(kernel: Option<usize>, stride: Option<usize>, padding: Option<usize>)`, `param_count`. |
| `AvgPool1d` (`AvgPool1D`) | `new(kernel_size, stride, padding, count_pad) -> Result<Self>`; fields add `count_pad`. | Same setters/builders as MaxPool1d plus `with_pad_count`; `set_params` also accepts `pad_count: Option<bool>`. |
| `MaxPool2d` (`MaxPool2D`) | `new(kernel, stride, padding) -> Result<Self>`; fields are 2D tuples. | `with_kernel`, `with_stride`, `with_padding`, `sym_stride`, `sym_kernel`, `sym_pad`, matching `with_sym_*`, `set_params` with optional tuples, `param_count`. |
| `AvgPool2d` (`AvgPool2D`) | `new(kernel, stride, padding, count_pad) -> Result<Self>`; fields add `count_pad`. | Same as MaxPool2d plus `with_pad_count`; `set_params` also accepts optional count flag. |

Padding and stride semantics follow the corresponding tensor operations in TZoR. Pooling constructors validate positive kernels and strides. `param_count()` is zero for all pools.

## Adaptive pooling

All adaptive pools expose `output_size` and `new(output_size) -> Result<Self>`, rejecting zero output dimensions. Each has `param_count() -> usize` (zero):

- `AdaptiveMaxPool1d` (`AdaptiveMaxPool1D`) and `AdaptiveAvgPool1d` (`AdaptiveAvgPool1D`): scalar `usize` output length.
- `AdaptiveMaxPool2d` (`AdaptiveMaxPool2D`) and `AdaptiveAvgPool2d` (`AdaptiveAvgPool2D`): `(height, width)` output size.

Global variants have no configuration or parameters and are represented directly in `Layer`: `GlobalAvgPool1d`, `GlobalMaxPool1d`, `GlobalAvgPool2d`, and `GlobalMaxPool2d`.

## Public validation helpers

```rust
pub fn validate_pool(kernel: (usize, usize), stride: (usize, usize)) -> Result<()>
pub fn validate_conv1d_input<T: Float>(input: &Tensor<T>, channels: usize) -> Result<()>
```

`validate_conv1d_input` requires rank three and the expected channel dimension. The shared layer dispatcher reports dimension mismatch through `NeuralNets::Result`.

## Sequential builder shortcuts

`Sequential` offers the `emplace_*`, default `add_*`, and prebuilt `append_*` variants for Conv1d/2d and transposed Conv1d/2d. It also provides `add_*`/`append_*`/`emplace_*` families for fixed and adaptive pools and the four global pools. The `add_*` convolution helpers use ReLU and KaimingUniform weights; explicit `emplace_*` helpers accept activation and initializer. Pool helper parameters mirror the constructors above. `add_avg_pool1d` and `add_avg_pool2d` set `count_pad = true`; use `emplace_*` or append a configured layer to choose the flag.
````

### `docs/common.md`

- 6,318 bytes; 75 lines; SHA-256 `164b94e14c1ddebe6295401077efbbab2f506c8ef4a4827c70695f4362613508`.

````md
# Common types and layer dispatch

The modules `common`, `layer`, and `layers` define the shared vocabulary for all NieR networks. Tensor and device types are supplied by TZoR and Utilities.

## Result and errors

```rust
pub type Result<T> = std::result::Result<T, Tensors::error::TensorError>;
```

NieR uses TZoR's `TensorError` for invalid dimensions, incompatible shapes/devices, and underlying tensor failures. Use `?` to propagate these errors. Many argument validation failures are represented as `TensorError::InvalidShape`.

## Activation

`Activation` selects an elementwise activation used by layers with fused activation and by `Layer::Activation`:

`None`, `Linear`, `Relu`, `LeakyRelu(f64)`, `Sigmoid`, `Tanh`, `Gelu`, `Elu(f64)`, `Selu`, `SiLu`, `Softplus`, `Mish`, `Softsign`, `HardSigmoid`, `HardTanh { min: f64, max: f64 }`, `Softmax`.

`validate_activation(activation) -> Result<()>` checks finite, nonnegative LeakyReLU/ELU coefficients and finite increasing HardTanh bounds. Softmax is applied by the layer activation helper along its configured feature axis.

## Initializer

`Initializer` selects parameter initialization: `He`, `Kaimang`, `Xavier`, `Glorot`, `Normal`, `Uniform { bound }`, `KaimingUniform`, `HeUniform`, `KaimingNormal`, `HeNormal`, `XavierUniform`, `GlorotUniform`, `LeCunNormal`, `LeCunUniform`, `Zeros`, `Ones`, and `Constant(f64)`. `initialize(shape, fan_in, fan_out, initializer, rng) -> Result<Tensor<T>>` is the public generic initializer helper. Random strategies consume the supplied Utilities RNG. `Kaimang` is the spelling used by the current API.

## Loss selector

`Loss` variants: `MeanSquaredError`, `MeanAbsoluteError`, `BinaryCrossEntropy`, `CategoricalCrossEntropy`, `BinaryCrossEntropyWithLogits`, `CategoricalCrossEntropyWithLogits`, `Huber { delta }`, `SmoothL1`, `KullbackLeibler`, `Hinge`, and `PoissonNll`. See [Losses](loss.md) for target shape/range expectations and helper function signatures.

## FitOptions and EpochMetrics

```rust
pub struct FitOptions { pub epochs: usize, pub batch_size: usize, pub shuffle: bool, pub seed: u64 }
pub struct EpochMetrics { pub epoch: usize, pub loss: f64, pub samples: usize }
```

`FitOptions::default()` sets `{ epochs: 100, batch_size: 32, shuffle: true, seed: 42 }`. `EpochMetrics` reports the epoch index, mean loss, and examples processed. These types are re-exported at the crate root.

## Layer enum

`layer::Layer<T: Float>` is the runtime-dispatch enum used by `Sequential`. Variants are `Dense`, `Conv1d`, `Conv2d`, `ConvTranspose1d`, `ConvTranspose2d`, `Dropout`, `Identity`, `Unflatten`, `LayerNorm`, `RMSNorm`, `BatchNorm1d`, `PRelu`, `Residual(Box<ResidualBlock<T>>)`, `Activation`, `Flatten`, `MaxPool2d`, `AvgPool2d`, `MaxPool1d`, `AvgPool1d`, `AdaptiveMaxPool1d`, `AdaptiveAvgPool1d`, `AdaptiveMaxPool2d`, `AdaptiveAvgPool2d`, `GlobalAvgPool1d`, `GlobalMaxPool1d`, `GlobalAvgPool2d`, `GlobalMaxPool2d`, `Lstm`, `Gru`, `Attention`, `MultiHeadAttention`, `Transformer`, `SinusoidalPositionalEncoding`, `RotaryPositionalEncoding`, and `Layer(Box<Layer<T>>)`. `layers::spec::TokenEmbedding<T>` is configured separately on `Sequential` rather than represented as a `Layer` variant.

Public `Layer<T>` methods:

| Signature | Description |
| --- | --- |
| `unwrapped(&self) -> &Self` | Follow nested `Layer` wrappers until the underlying layer. |
| `params(&self) -> Vec<Tensor<T>>` | Return cloned handles for trainable tensors in layer-defined order. |
| `param_count(&self) -> usize` | Total number of scalar parameters. |
| `set_params(&mut self, params: &[Tensor<T>]) -> Result<()>` | Replace this layer's parameters, validating expected count, shapes, and devices where implemented. |
| `input_size(&self) -> Option<usize>` | Known input feature/channel width, when available. |
| `output_size(&self, input_features: Option<usize>) -> Option<usize>` | Known output width, or the given width for shape-preserving layers. |
| `forward(&self, input: &Tensor<T>) -> Result<Tensor<T>>` | Apply the layer. Expected rank depends on variant; see family guides. |
| `forward_graph(&mut self, input: &Comp<T>, training: bool, rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)>` | Build an autograd graph and return graph nodes for trainable parameters. The training flag and RNG are used by graph layers that support training behavior. |

## Shared public helpers

| Signature | Behavior |
| --- | --- |
| `valid_unit(x: f64) -> bool` | True for finite `0 <= x < 1`. |
| `valid_positive(x: f64) -> bool` | True for finite `x > 0`. |
| `valid_nonnegative(x: f64) -> bool` | True for finite `x >= 0`. |
| `validate_feature_input(input, features, name) -> Result<()>` | Requires rank at least 2 and final dimension equal to `features`. |
| `flatten(input) -> Result<Tensor<T>>` | Preserve dimension 0 as batch and reshape remaining dimensions to one feature axis; requires rank at least 2. |
| `validate_activation(activation) -> Result<()>` | Validate parameterized activation configuration. |
| `initialize(shape, fan_in, fan_out, initializer, rng) -> Result<Tensor<T>>` | Create a tensor with the selected initializer. |
| `set_wt_b(weight: &mut Tensor<T>, bias: &mut Tensor<T>, params: &[Tensor<T>]) -> Result<()>` | Shared setter for a two-tensor weight/bias pair. |
| `validate_pool(kernel, stride) -> Result<()>` | Require positive 2D pooling kernel and stride components. |
| `validate_conv1d_input(input, channels) -> Result<()>` | Require `[batch, channels, length]` with matching channels. |
| `layers::spec::validate_token_indices(token_ids, vocab_sz) -> Result<Vec<usize>>` | Validate token IDs and return flattened usize indexes. |

The CNN-specific validation helpers live in `layers::cnn`; token index validation lives in `layers::spec`.

## Module and root exports

Public modules are `common`, `layer`, `layers`, `loss`, `nn`, and `optim`. The crate root re-exports the common types (`Activation`, `EpochMetrics`, `FitOptions`, `Initializer`, `Loss`, `Result`), basic and CNN layers, LSTM/GRU, positional encodings, `Sequential`/`NeuralNetwork`, and optimizer types. Attention types and `TokenEmbedding` are accessed through `NeuralNets::layers::attention` and `NeuralNets::layers::spec` (or their `NeuralNets::layers` re-exports). Loss functions are accessed through `NeuralNets::loss`.
````

### `docs/loss.md`

- 2,840 bytes; 45 lines; SHA-256 `6394a906fdefc8a8fb1a743717b8195962b204ef1c741d928bbfd5bbce870acb`.

````md
# Losses

Loss selectors live in `common::Loss` and are re-exported from the crate root. Loss operations require prediction and target tensors with identical shapes and devices; empty predictions are rejected.

## Loss variants

| Variant | Computation and notes |
| --- | --- |
| `MeanSquaredError` | Mean of squared elementwise errors. |
| `MeanAbsoluteError` | Mean absolute elementwise error. |
| `BinaryCrossEntropy` | Probability BCE; target values must be in `[0,1]`; predictions are clamped for numerical stability. |
| `CategoricalCrossEntropy` | Probability CCE on rank-2 `[batch, classes]` tensors; targets are same-shape class distributions/one-hot rows. |
| `BinaryCrossEntropyWithLogits` | Stable logits BCE; target must be in `[0,1]`. |
| `CategoricalCrossEntropyWithLogits` | Log-softmax CCE; rank-2 `[batch, classes]`, same-shaped target distribution. |
| `Huber { delta }` | Quadratic near zero and linear outside `delta`; delta must be finite and positive. |
| `SmoothL1` | Huber-style loss with transition at absolute error 1. |
| `KullbackLeibler` | Elementwise `target * ln(target / prediction)` mean; target cannot be negative. |
| `Hinge` | Mean `max(0, 1 - prediction * target)`. |
| `PoissonNll` | Mean Poisson negative log-likelihood using positive-clamped prediction. |

Categorical losses expect dense target arrays with the same shape as predictions. For integer labels, use the `Sequential` class-index training/evaluation helpers or explicitly call `one_hot`.

## Functions

```rust
pub fn loss_comp<T: Float>(prediction: &Comp<T>, target: &Tensor<T>, loss: Loss) -> Result<Comp<T>>
pub fn loss_and_gradient<T: Float>(prediction: &Tensor<T>, target: &Tensor<T>, loss: Loss)
    -> Result<(Tensor<T>, Tensor<T>)>
pub fn metrics_loss_value<T: Float>(prediction: &Tensor<T>, target: &Tensor<T>, loss: Loss)
    -> Result<T>
pub fn one_hot<T: Float>(labels: &Tensor<i32>, classes: usize, device: Device) -> Result<Tensor<T>>
```

`loss_comp` returns an autograd graph scalar. `loss_and_gradient` creates a prediction leaf, runs backward, and returns the scalar loss tensor and prediction gradient. `metrics_loss_value` delegates compatible losses to the companion Metrics implementation and computes the remaining variants using NieR's loss graph. `one_hot` preserves the label tensor's shape and appends `classes`; it rejects zero class count and out-of-range labels. The `Device` parameter is `Utilities::device::Device::Device`.

## Example

```rust
use NeuralNets::{Loss, loss};

let (value, gradient) = loss::loss_and_gradient(&prediction, &target, Loss::MeanSquaredError)?;
println!("loss={value:?}; gradient shape={:?}", gradient.shape());
```

The low-level functions are public in `NeuralNets::loss`; they are not re-exported at crate root. Loss validation and tensor failures use `NeuralNets::Result`.
````

### `docs/model.md`

- 10,856 bytes; 100 lines; SHA-256 `10c584df00662d6ad1ec4b6c50decc70841d6520d68b0187f6aef076792d4f08`.

````md
# Model building and training

`nn::Sequential<T>` (also exported as `NeuralNetwork<T>` and `NN<T>`) stores an ordered list of `Layer<T>` values and an optional token embedding. `T` is a floating element type from TZoR. Methods that create layers return `Result<&mut Self>`, so calls can be chained.

```rust
use NeuralNets::{Activation, Initializer, Sequential};
use Tensors::dtype::F32;
use Utilities::{device::Device::Device, random::Random::Rng};

let mut rng = Rng::seed(42);
let mut model = Sequential::<F32>::new_on(Device::Cpu);
model.emplace_dense(4, 16, Activation::Relu, Initializer::He, &mut rng)?
     .emplace_dense(16, 3, Activation::Softmax, Initializer::Xavier, &mut rng)?;
```

## Construction and inspection

| Signature | Description |
| --- | --- |
| `Sequential::new() -> Self` | Empty CPU model. |
| `Sequential::new_on(device: Device) -> Self` | Empty model on a TZoR device. |
| `Sequential::new_from(layers: &[Layer<T>], tok_emb: Option<TokenEmbedding<T>>) -> Self` | Clone prebuilt layers and optional embedding; infer device from embedding or first parameter. |
| `set_seed(&mut self, seed: u64)` | Reset the model's internal random generator. |
| `layer_count(&self) -> usize`, `is_empty(&self) -> bool` | Count layers (including embedding) or test emptiness. |
| `layers(&self) -> &[Layer<T>]`, `layers_mut(&mut self) -> &mut [Layer<T>]` | Borrow stored layers. |
| `embedding(&self) -> Option<&TokenEmbedding<T>>`, `device(&self) -> Device` | Inspect embedding and device. |
| `input_size(&self) -> Option<usize>`, `output_size(&self) -> Option<usize>` | Infer a feature width when supported; flattening or shape-changing layers may make the result unknown. |
| `params(&self) -> Vec<Tensor<T>>`, `param_count(&self) -> usize` | Clone parameter handles in embedding-then-layer order, and sum their element counts. |
| `set_parameters(&mut self, parameters: &[Tensor<T>]) -> Result<()>` | Replace parameters in the same order. Shapes/devices must match. |
| `add_layer(&mut self, layer: Layer<T>) -> Result<&mut Self>`, `add_layers(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self>` | Append a layer or sequence; checks neighboring known feature widths. |

Layer constructors are grouped below. For most supported layer types, `emplace_*` accepts explicit activation/initializer/RNG settings, `add_*` uses the convenience defaults, and `append_*` accepts an already constructed layer. Exact method names and parameters are recorded in each layer guide.

## Forward pass and prediction

| Signature | Behavior |
| --- | --- |
| `forward(&self, input: &Tensor<T>) -> Result<Tensor<T>>` | Apply stored layers in order. |
| `predict(&self, input: &Tensor<T>) -> Result<Tensor<T>>` | Alias for `forward`. |
| `predict_classes(&self, input: &Tensor<T>) -> Result<Tensor<i32>>` | Argmax over the final class axis. |
| `accuracy(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<f64>` | Compare predicted and target class indexes. |
| `forward_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>>` | Embed integer token IDs, then run later layers. Requires an embedding. |
| `predict_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>>` | Alias for `forward_tokens`. |
| `validate_input(&self, input: &Tensor<T>) -> Result<()>` | Check input feature width against the first known layer. |
| `validate_dataset_pair(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<()>` | Validate input and leading batch dimensions. |

## Embeddings

`emplace_embedding(vocabulary_size, embedding_dim, initializer, rng)`, `add_embedding(embed)`, and `attach_embedding(embed)` install one `TokenEmbedding<T>`. IDs are `i32`, nonnegative, and less than the vocabulary size. A model with embeddings uses `forward_tokens` and token-specific training methods. The embedding table is included first in the model parameter list.

## Training and evaluation signatures

| Signature | Description |
| --- | --- |
| `train_on_batch(&mut self, input, target, loss, optim) -> Result<T>` | One gradient update for a batch. |
| `train_tokens_on_batch(&mut self, token_ids, target, loss, optim) -> Result<T>` | One update using token IDs and the model embedding. |
| `fit(&mut self, input, target, loss, optim, options) -> Result<Vec<EpochMetrics>>` | Train for `options.epochs`; return mean loss and sample count per epoch. |
| `fit_with(&mut self, input, target, loss, optim, options, scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>>` | `fit` with optional epoch scheduler. |
| `fit_with_sched(&mut self, input, target, loss, optim, options, scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>>` | Scheduler convenience wrapper. |
| `fit_tok(&mut self, token_ids, target, loss, optim, options) -> Result<Vec<EpochMetrics>>` | Train on token ID batches. |
| `fit_tok_with(&mut self, token_ids, target, loss, optim, options, scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>>` | Token training with optional schedule. |
| `fit_classidx_with(&mut self, input, labels: &Tensor<i32>, loss, optim, options) -> Result<Vec<EpochMetrics>>` | Train with integer class labels converted to one-hot targets. |
| `fit_classidx(&mut self, input, labels, optim, options) -> Result<Vec<EpochMetrics>>` | Class-index convenience using categorical cross entropy. |
| `fit_classidx_with_sched(&mut self, input, labels, loss, optim, options, scheduler) -> Result<Vec<EpochMetrics>>` | Class-index training with an explicit scheduler. |
| `fit_tok_classidx_with(&mut self, token_ids, labels, loss, optim, options, scheduler) -> Result<Vec<EpochMetrics>>` | Token training with integer class labels. |
| `fit_tok_classidx(&mut self, token_ids, labels, optim, options) -> Result<Vec<EpochMetrics>>` | Token class-index convenience using categorical cross entropy. |
| `eval(&self, input, target, loss) -> Result<T>` | Compute configured loss without updating parameters. |
| `eval_classidx(&self, input, labels, loss) -> Result<T>` | Evaluate with integer class labels. |

`FitOptions` defaults to 100 epochs, batch size 32, shuffling enabled, and seed 42. Training validates a nonzero batch size and compatible leading dimensions. `EpochMetrics.epoch` is the epoch index, `loss` is the epoch average, and `samples` is the number of examples used. For class-index helpers, the number of classes is taken from model output width and labels must be in range.

For precision, `fit_classidx_with` and `fit_classidx` do not accept a scheduler; use `fit_classidx_with_sched` for that case. `fit_tok_classidx_with` takes `Option<&mut LrScheduler<T>>`, while `fit_tok_classidx` uses no scheduler. Both class-index paths accept only categorical cross-entropy losses. Epoch values in returned metrics are one-based.

## Layer-builder inventory

All builder methods return `Result<&mut Self>`. Exact public helper names are listed below (types use `T` as the model's float type):

| Family | Available methods |
| --- | --- |
| Embedding | `emplace_embedding(vocabulary_size, embedding_dim, initializer, rng)`, `add_embedding(embed)`, `attach_embedding(embed)`. |
| Arbitrary layers | `add_layer(layer)`, `add_layers(layers)`. |
| Dense | `emplace_dense(input_size, output_size, activation, initializer, rng)`, `add_dense(input_size, output_size)`, `append_dense(layer)`. |
| Conv2d / Conv1d | `emplace_conv2d(in_channels, out_channels, kernel, stride, padding, activation, initializer, rng)`, `add_conv2d(in_channels, out_channels, kernel, stride, padding)`, `append_conv2d(layer)`; same forms for `conv1d` with scalar kernel/stride/padding. |
| Transposed convolution | `emplace_conv_transpose2d(...)`, `add_conv_transpose2d(...)`, `append_conv_transpose2d(layer)`; matching `conv_transpose1d` methods. Explicit `emplace` forms take activation, initializer, and RNG; `add` forms use ReLU and KaimingUniform. |
| Dropout, normalization, PReLU | `emplace_dropout(probability)`, `add_dropout(probability)`, `append_dropout(layer)`; matching `emplace/add/append_layer_norm`, `emplace/add/append_rms_norm`, `emplace/add/append_batch_norm1d`, and `emplace/add/append_prelu`. Explicit layer norm takes epsilon; convenience layer norm uses `1e-5`. |
| Simple shape/activation layers | `emplace/add/append_activation(activation)`, `emplace/add/append_flatten()`, `emplace/add_identity()`, `append_identity(layer)`, `emplace/add_unflatten(dim, unflattened_size)`, `append_unflatten(layer)`. |
| Global pools | For each of `global_avg_pool1d`, `global_max_pool1d`, `global_avg_pool2d`, and `global_max_pool2d`: `emplace_*()`, `add_*()`, `append_*()`. |
| Fixed pools | `emplace/add_max_pool1d(kernel_size, stride, padding)`, `append_max_pool1d(layer)`; `emplace_avg_pool1d(kernel_size, stride, padding, count_pad)`, `add_avg_pool1d(kernel_size, stride, padding)`, `append_avg_pool1d(layer)`; corresponding 2D methods use tuple kernel/stride/padding. The short `add_avg_pool*` methods count padded cells. |
| Adaptive pools | `emplace/add_adaptive_{max,avg}_pool1d(output_size)`, `append_adaptive_{max,avg}_pool1d(layer)`; corresponding 2D methods use `(height, width)` output size. |
| Residual | `emplace_residual(layers)`, `add_residual(layers)`, `append_residual(layer)`. |
| Recurrent | `emplace_lstm(input_size, hidden_size, initializer, rng)`, `add_lstm(input_size, hidden_size)`, `append_lstm(layer)`; corresponding `gru` methods. |
| Attention | `add_attention()`; `emplace_multihead_attention(embed_dim, num_heads, initializer, rng)` and alias `emplace_mh_attention(...)`; `add_multihead_attention(embed_dim, num_heads)`, alias `add_mh_attention(...)`; causal add forms `add_causal_multihead_attention(...)` and `add_causal_mh_attention(...)`; `append_multihead_attention(layer)` and `append_mh_attention(layer)`. |
| Transformer | `emplace_transformer_encoder(embed_dim, num_heads, feedforward_dim, dropout, initializer, rng)` and alias `emplace_transformer(...)`; `add_transformer_encoder(embed_dim, num_heads, feedforward_dim, dropout)` and alias `add_transformer(...)`; `append_transformer_encoder(layer)` and `append_transformer(layer)`. |
| Positional encoding | `add_sinusoidal_positional_encoding()`, alias `add_sin_encoder()`; `add_rotary_positional_encoding()`, `add_rope(base)`. |

The layer guides document the corresponding direct constructors and configuration methods. Note that `emplace` and `add` are not consistently semantically distinct; use the listed signatures and defaults as written.

## Current implementation notes

The current `Layer::Dropout` forward path returns the input unchanged; it does not sample a mask or scale values. `BatchNorm1d` forward uses stored running statistics, but this crate's ordinary forward/training path does not update them. Treat these layers accordingly until training-mode state handling is added. `Sequential` also has no separate `train()`/`eval()` mode flag.
````

### `docs/optim.md`

- 3,817 bytes; 69 lines; SHA-256 `06abb50ee281628b8ae73251b8b24372127b67b08e5dac94a0ab2991afe1bc2d`.

````md
# Optimizers and learning-rate schedules

The optimizer API is defined in `optim` and re-exported at the crate root. The methods update TZoR tensors in place and retain state between calls. Create a fresh optimizer or call `reset()` when beginning a new optimization run.

## OptimizerKind

`OptimizerKind` variants and parameters:

| Variant | Fields |
| --- | --- |
| `Sgd` | None. |
| `Momentum { momentum }` | Momentum coefficient in `[0,1)`. |
| `Nesterov { momentum }` | Momentum coefficient in `[0,1)`. |
| `RmsProp { rho, epsilon }` | `rho` in `[0,1)`, positive epsilon. |
| `Adagrad { epsilon, lr_decay, weight_decay, initial_accumulator }` | Positive epsilon; other values nonnegative. |
| `Adadelta { rho, epsilon }` | `rho` in `[0,1)`, positive epsilon. |
| `Adam { beta1, beta2, epsilon }` | Betas in `[0,1)`, positive epsilon. |
| `AdamW { beta1, beta2, epsilon, weight_decay }` | Adam betas/epsilon and nonnegative decoupled weight decay. |

## Optimizer<T>

Public fields are `lr: T`, `kind: OptimizerKind`, and `max_grad_norm: Option<T>`; internal moments and step counter are private.

| Signature | Description |
| --- | --- |
| `Optimizer::new(lr, kind) -> Result<Self>` | Construct any validated optimizer with positive finite learning rate. |
| `sgd(lr)`, `momentum(lr, momentum)`, `nesterov(lr, momentum)` | Convenience constructors. |
| `rmsprop(lr, rho, epsilon)` | Configure RMSProp. |
| `adam(lr)`, `adamw(lr, weight_decay)` | Adam defaults: beta1 `0.9`, beta2 `0.999`, epsilon `1e-8`. |
| `adagrad(lr)` | Defaults epsilon `1e-10`, other optional accumulators/decays zero. |
| `adadelta(lr)` | Defaults rho `0.9`, epsilon `1e-6`. |
| `reset(&mut self)` | Clear moments and step count. |
| `step_count(&self) -> usize` | Number of updates since initialization/reset. |
| `set_lr(&mut self, lr) -> Result<()>` | Replace learning rate with positive finite value. |
| `with_grad_clip(self, max_norm) -> Result<Self>` | Enable global gradient norm clipping at a positive finite norm. |
| `update(&mut self, params: &mut [Tensor<T>], grads: &[Tensor<T>]) -> Result<()>` | Validate matching counts/shapes/devices and apply one update. |

The parameter and gradient slices must use the same order. Moment buffers are reinitialized if parameter count or shapes change. Gradient clipping rescales the combined gradient norm before each optimizer's update rule.

```rust
use NeuralNets::optim::Optimizer;
use Tensors::dtype::F32;

let mut optimizer = Optimizer::<F32>::adam(F32::from_f32(1e-3))?
    .and_then(|opt| opt.with_grad_clip(F32::from_f32(1.0)))?;
optimizer.update(&mut parameters, &gradients)?;
```

## Learning-rate schedule

`LrSched` variants:

- `Step { step_size, gamma }`: multiply base rate by `gamma` every `step_size` epochs.
- `Exponential { gamma }`: base rate times `gamma^epoch`.
- `CosineAnnealing { steps, lb_lr }`: cosine decay from base rate to lower bound across `steps`.

`LrScheduler<T>` stores a schedule, base rate, and last epoch. Public methods:

```rust
pub fn new(schedule: LrSched, base_lr: T) -> Result<Self>
pub fn step_decay(base_lr: T, step_size: usize, gamma: f64) -> Result<Self>
pub fn exponential(base_lr: T, gamma: f64) -> Result<Self>
pub fn cosine_annealing(lr: T, steps: usize, lb_lr: T) -> Result<Self>
pub fn schedule(&self) -> LrSched
pub fn last_epoch(&self) -> Option<usize>
pub fn step(&mut self, epoch: usize, optimizer: &mut Optimizer<T>) -> Result<T>
```

Scheduler epochs must be monotonic. `step` computes and applies the rate to the optimizer, then returns it. Schedule parameters are validated at construction; gamma is required positive (it may exceed one for step/exponential schedules), and cosine lower bound must be between zero and base rate. For integration with training, see `Sequential::fit_with` in [Model building](model.md).
````

### `docs/sequence-layers.md`

- 5,643 bytes; 66 lines; SHA-256 `4c77616ac7466c0be8e87ff9b54fa2750653124ad05b5a69fd548444bec9d5c2`.

````md
# Recurrent, attention, and positional layers

These modules operate on sequence tensors. Unless noted, model inputs are batch-first: `[batch, sequence, features]`.

## LSTM and GRU

| Type (aliases) | Constructor | Methods |
| --- | --- | --- |
| `Lstm<T>` (`LSTM<T>`) | `new(input_sz, hidden_sz, initializer, rng, device) -> Result<Self>` | `forward(&Tensor<T>) -> Result<Tensor<T>>`, `forward_graph(&Comp<T>) -> Result<(Comp<T>, Vec<Comp<T>>)>`, `set_parameters(&[Tensor<T>])`, `to_device`, `param_count`. |
| `Gru<T>` (`GRU<T>`) | `new(input_sz, hidden_sz, initializer, rng, device) -> Result<Self>` | Same method set as Lstm. |

Both hold `w_ih`, `w_hh`, `b_ih`, and `b_hh` as public tensor fields, plus `input_sz` and `hidden_sz`. Inputs have shape `[batch, seq_len, input_sz]`; outputs contain one hidden vector per sequence step, with final dimension `hidden_sz`. `forward_graph` returns its sequence result together with intermediate graph values for gradient flow. `param_count()` counts gate parameters.

## Attention

| Type (aliases) | Constructor and methods |
| --- | --- |
| `Attention` (`SelfAttention`) | `new() -> Self`; `forward(query, key, value) -> Result<Tensor<T>>`; `forward_graph(query: &Comp<T>, key: &Comp<T>, value: &Comp<T>) -> Result<Comp<T>>`; `param_count()`. Stateless scaled dot-product attention. |
| `MultiHeadAttention<T>` (`MultiheadAttention<T>`, `MHAttention<T>`, `MHA<T>`) | `new(embed_dim, num_heads, initializer, rng, device) -> Result<Self>`; `new_causal(...) -> Result<Self>`; `forward(input) -> Result<Tensor<T>>`; `forward_graph(input: &Comp<T>) -> Result<(Comp<T>, Vec<Comp<T>>)>`; `forward_graph_with_rope(input, rope: Option<&RotaryPositionalEncoding>)`; `params()`, `set_params(&[Tensor<T>])`, `param_count()`. |

Multi-head attention fields are `embed_dim`, `n_heads`, `causal`, and the query/key/value/output `Dense<T>` projections. `embed_dim` must be divisible by head count. Input and output shapes are `[batch, sequence, embed_dim]`. Causal construction masks future positions. Parameters are ordered as weights then biases for q, k, v, and output projections.

## Transformer encoder

`TransformerEncoderLayer<T>` (aliases `TransformerLayer<T>`, `TransformerBlock<T>`, `Transformer<T>`) is constructed with:

```rust
pub fn new(
    embed_dim: usize, num_heads: usize, ffn_dim: usize, dropout: f64,
    initializer: Initializer, rng: &mut Rng, device: Device,
) -> Result<Self>
```

Methods: `forward(&Tensor<T>) -> Result<Tensor<T>>`, `forward_graph(&Comp<T>, training: bool, rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)>`, `forward_graph_with_rope(input, training, rng, rope: Option<&RotaryPositionalEncoding>)`, `params()`, `set_params(&[Tensor<T>])`, and `param_count()`. Fields expose attention, two feed-forward Dense layers, two LayerNorms, dimensions, and dropout. Inputs/outputs use `[batch, sequence, embed_dim]`; feed-forward width is `ffn_dim`.

## Token embeddings

`layers::spec::TokenEmbedding<T>` (aliases `TokenEmbed<T>` and `TokenEmbedder<T>`) stores a `vocab_sz`, `embed_dim`, and public weight table.

```rust
pub fn new(vocab_sz: usize, embed_dim: usize, initializer: Initializer,
           rng: &mut Rng, device: Device) -> Result<Self>
pub fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>>
pub fn to_device(&mut self, device: Device) -> Result<()>
pub fn with_device(self, device: Device) -> Result<Self>
pub fn validate_token_indices(token_ids: &Tensor<i32>, vocab_sz: usize) -> Result<Vec<usize>>
```

Token IDs may have any rank; output has the same leading shape with `embed_dim` appended. IDs outside `[0, vocab_sz)` and device mismatches return an error. `validate_token_indices` flattens validated IDs to usize indexes.

## Positional encodings

| Type (aliases) | Signatures |
| --- | --- |
| `SinusoidalPositionalEncoding` (`PositionalEncoding`, `PosEncoder`, `SinePosEncoder`) | `new() -> Self`; `forward<T>(&Tensor<T>) -> Result<Tensor<T>>`; `encode<T>(seq_len, embed_dim, device) -> Result<Tensor<T>>`; `param_count()`. |
| `RotaryPositionalEncoding` (`RotaryEncoding`, `RotEncoder`, `Rope`, `RoPE`) | `new() -> Self` (base 10,000); `new_with_base(base: f64) -> Result<Self>`; `forward<T>(&Tensor<T>) -> Result<Tensor<T>>`; `encode<T>(seq_len, embed_dim, device)`; `encode_with_base<T>(seq_len, embed_dim, base, device)`; `forward_graph<T>(&Comp<T>) -> Result<Comp<T>>`; `param_count()`. |

Sinusoidal `forward` adds a position table to the input; the sequence and embedding dimensions are inferred from the input. Rotary encoding is exposed as an input/graph transform and can also be passed to attention graph methods. Encoding tables are generated on the requested Utilities device and have no learned parameters.

## Sequential helpers

`Sequential` includes `add_lstm`/`emplace_lstm`/`append_lstm`, the matching GRU family, `add_attention`, multi-head attention aliases (`add_multihead_attention`, `add_mh_attention`, causal counterparts, explicit `emplace_*`, and `append_*`), transformer encoder aliases, and positional-encoding builders (`add_sinusoidal_positional_encoding`, `add_sin_encoder`, `add_rotary_positional_encoding`, `add_rope(base)`). For `add_lstm`/`add_gru`, the layer uses the model's internal seeded RNG and its convenience initializer. See [Model building](model.md).

## Training-mode note

The transformer graph API accepts `training` and an RNG for dropout handling. The plain `forward` uses a fixed local RNG with `training = false`. `Sequential` does not currently pass a training-mode flag through its general `Layer::forward` dispatch; consider this when expecting training-time dropout behavior.
````

### `LICENSE`

- 35,020 bytes; 674 lines; SHA-256 `7c16bfbd373ff141e138069d043550a96ebe6f41a91e4c35651526abab1628b8`.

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

NieR :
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

    NieR Copyright (C) 2026 Ihit R Acharya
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

### `Makefile`

- 0 bytes; 0 lines; SHA-256 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`.

```text

```

### `README.md`

- 3,914 bytes; 65 lines; SHA-256 `8bd0674b3c96bc4c9cb08e589ec6a8694ef2cf65adf9b95f57a3519dba955d18`.

````md
# NieR

NieR is a Rust neural-network crate for composing tensor layers, evaluating losses, and training sequential models. It provides dense, convolutional, recurrent, normalization, pooling, attention, transformer, and positional-encoding layers, plus optimizers and learning-rate schedules.

## Workspace dependencies

NieR uses **TZoR** for tensor storage, operations, devices, and automatic differentiation. Keep a TZoR checkout available at the sibling path expected by this crate's `Cargo.toml` (currently `../Tensors`). **DfPr** provides dataset loading and preprocessing for applications that feed data into NieR; it is a companion crate and is not currently a direct dependency in NieR's manifest. Clone both crates when setting up the full local project, and make sure the local paths in the crate manifests point to those checkouts.

NieR's manifest also refers to the `Utilities` and `Metrics` crates used for device/random support and metric loss calculation.

## Quick start

```rust
use NeuralNets::{Activation, Initializer, Loss, Sequential};
use NeuralNets::optim::Optimizer;
use Tensors::{dtype::F32, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

fn main() -> NeuralNets::Result<()> {
    let mut rng = Rng::seed(7);
    let mut model = Sequential::<F32>::new_on(Device::Cpu);
    model.emplace_dense(2, 8, Activation::Relu, Initializer::He, &mut rng)?
         .emplace_dense(8, 1, Activation::Sigmoid, Initializer::Xavier, &mut rng)?;

    let x = Tensor::<F32>::from_vec(vec![0.0, 1.0, 1.0, 0.0], &[2, 2])?;
    let y = Tensor::<F32>::from_vec(vec![1.0, 0.0], &[2, 1])?;
    let mut optimizer = Optimizer::adam(F32::from_f32(0.001))?;
    let loss = model.train_on_batch(&x, &y, Loss::BinaryCrossEntropy, &mut optimizer)?;
    println!("batch loss: {loss:?}");
    Ok(())
}
```

The exact tensor constructors and device types come from TZoR and Utilities. Most NieR fallible APIs use `NeuralNets::Result<T>`, which is an alias for TZoR's `TensorError` result.

## Guides

- [Model building and training](docs/model.md): `Sequential`, inference, training, fit options, embeddings, class-index targets, and validation.
- [Common types and layer dispatch](docs/common.md): activation, initializer, loss and training enums/types, `Layer`, initialization, and shared helpers.
- [Basic layers](docs/basic-layers.md): dense, normalization, residual, dropout, identity, reshape, and learned PReLU layers.
- [Convolution and pooling](docs/cnn.md): 1D/2D convolution, transposed convolution, and pooling APIs.
- [Recurrent, attention, and transformer layers](docs/sequence-layers.md): LSTM, GRU, attention, multi-head attention, transformer encoder, token embeddings, and positional encodings.
- [Losses](docs/loss.md): loss formulas, gradient helpers, metrics, and one-hot encoding.
- [Optimizers and schedules](docs/optim.md): optimizer kinds, state, gradient clipping, and learning-rate schedules.

## Tensor shapes at a glance

| Operation | Expected input shape |
| --- | --- |
| Dense, normalization, PReLU | `[..., features]` (at least two dimensions for feature-aware validation) |
| Conv1d and 1D pooling | `[batch, channels, length]` |
| Conv2d and 2D pooling | `[batch, channels, height, width]` |
| LSTM and GRU | `[batch, sequence, input_features]` |
| Attention, multi-head attention, transformer | `[batch, sequence, embed_dim]` |
| Token embedding IDs | any shape of `i32`; output appends `embed_dim` |

## Source map

| Path | API area |
| --- | --- |
| `src/nn.rs` | Sequential model composition, inference, training, evaluation |
| `src/layer.rs`, `src/common.rs` | Layer dispatch, activations, initialization and common types |
| `src/layers/` | Basic, convolutional, recurrent, attention, positional and embedding layers |
| `src/loss.rs` | Loss computation and class-label conversion |
| `src/optim.rs` | Optimizers and learning-rate schedules |
````

### `src/common.rs`

- 2,809 bytes; 114 lines; SHA-256 `3859d8bcc1f942a5056fcd5930c0ecd0e472e3a68df5995df06bdda72f483330`.

```rust
use Tensors::{dtype::Float, error::TensorError, tensor::Tensor};
pub type Result<T> = std::result::Result<T, TensorError>;

pub(crate) fn invalid(message: impl Into<String>) -> TensorError {
    TensorError::InvalidShape(message.into())
}

/// Elementwise activation
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Activation {
    None,
    Linear,
    Relu,
    LeakyRelu(f64),
    Sigmoid,
    Tanh,
    Gelu,
    Elu(f64),
    Selu,
    SiLu,
    Softplus,
    Mish,
    Softsign,
    HardSigmoid,
    HardTanh {min: f64,max: f64},
    Softmax,
}

/// Weight init strats
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Initializer {
    He,
    Kaimang,

    Xavier,
    Glorot,

    Normal,
    Uniform { bound: f64 },

    KaimingUniform,
    HeUniform,

    KaimingNormal,
    HeNormal,

    XavierUniform,
    GlorotUniform,

    LeCunNormal,
    LeCunUniform,

    Zeros,
    Ones,
    Constant(f64),
}


#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Loss {
    MeanSquaredError,
    MeanAbsoluteError,
    BinaryCrossEntropy,
    CategoricalCrossEntropy,
    BinaryCrossEntropyWithLogits,
    CategoricalCrossEntropyWithLogits,
    Huber {delta: f64},
    SmoothL1,
    KullbackLeibler,
    Hinge,
    PoissonNll,
}

#[derive(Clone, Debug)]
pub struct FitOptions {
    pub epochs: usize,
    pub batch_size: usize,
    pub shuffle: bool,
    pub seed: u64,
}

impl Default for FitOptions {
    fn default() -> Self { Self {epochs: 100,batch_size: 32,shuffle: true,seed: 42} }
}

#[derive(Clone, Copy, Debug, PartialEq)]
pub struct EpochMetrics {
    pub epoch: usize,
    pub loss: f64,
    pub samples: usize,
}


pub fn valid_unit(x: f64) -> bool {x.is_finite() && (0.0..1.0).contains(&x)}
pub fn valid_positive(x: f64) -> bool {x.is_finite() && x > 0.0}
pub fn valid_nonnegative(x: f64) -> bool {x.is_finite() && x >= 0.0}

pub fn validate_feature_input<T: Float>(input: &Tensor<T>, features: usize, name: &str) -> Result<()> {
    if input.ndim() < 2 || input.shape().last() != Some(&features) { return Err(invalid(format!("{name} expects final dimension {features}, got {:?}",input.shape()))); }
    Ok(())
}

pub fn flatten<T: Float>(input: &Tensor<T>) -> Result<Tensor<T>> {
    if input.ndim() < 2 {return Err(invalid("Flatten layer requires batch dim and at least 1 feature dim"));}
    Ok(input.reshape(&[input.shape()[0] as isize, -1])?)
}

pub fn validate_activation(activation: Activation) -> Result<()> {
    match activation {
        Activation::LeakyRelu(a) | Activation::Elu(a) if !a.is_finite() || a < 0.0 => Err(invalid("activation coeff must be finite and non negative")),
        Activation::HardTanh { min, max } if !min.is_finite() || !max.is_finite() || min >= max => {Err(invalid("hardtanh requires finite min & max where min < max"))}
        _ => Ok(()),
    }
}
```

### `src/helper.rs`

- 850 bytes; 54 lines; SHA-256 `b8cbf4099ea88c03f7cafc3e58279c22fdd285aa03688171af215e99a56a0968`.

```rust
pub mod Helper{
    use std::process::exit;



    const DBG_STR: &str = "";
    const OK:i32 = 0;
    const ERR:i32 = -1;


    #[derive(Debug,Clone)]
    pub struct CLI{
        pub dbg: bool
    }


    pub fn Help(){
        println!("{DBG_STR}");
        exit(OK);
    }


    impl CLI{
        pub fn new() -> Self{
            Self {dbg: false  }
        }

        pub fn Parse_Args(&mut self){
            let args: Vec<String> = std::env::args().skip(1).collect();
           for i in &args{
                if i == "-d" || i == "--debug" || i == " --DEBUG" || i == "-D"{
                    self.dbg = true;
                } else if i == "-h" || i == "--help" || i == " --HELP" || i == "-H"{
                    Help();
                } else{
                    Help();
                }
           } 


        }



    }


    





}
```

### `src/layer.rs`

- 39,022 bytes; 677 lines; SHA-256 `56c818af4634456843e503e13fb6be2bf1f0b07974fc4ae89490d86369d1765a`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::random::Random::Rng;
use crate::{common::{Activation, Initializer, Result, flatten, invalid, validate_activation, validate_feature_input}, layers::{attention::{Attention, MultiHeadAttention, TransformerEncoderLayer}, basic::{BatchNorm1d, Dense, Dropout, Identity, LayerNorm, PRelu, RMSNorm, ResidualBlock, Unflatten}, cnn::{AdaptiveAvgPool1d, AdaptiveAvgPool2d, AdaptiveMaxPool1d, AdaptiveMaxPool2d, AvgPool1d, AvgPool2d, Conv1d, Conv2d, ConvTranspose1d, ConvTranspose2d, MaxPool1d, MaxPool2d, validate_conv1d_input}, positional::{RotaryPositionalEncoding, SinusoidalPositionalEncoding}, rnn::{Gru, Lstm}}};

/// Layer Wrapper using for NN
#[derive(Clone,Debug)]
pub enum Layer<T: Float> {
    Dense(Dense<T>),
    Conv1d(Conv1d<T>),
    Conv2d(Conv2d<T>),
    ConvTranspose1d(ConvTranspose1d<T>),
    ConvTranspose2d(ConvTranspose2d<T>),
    Dropout(Dropout),
    Identity(Identity),
    Unflatten(Unflatten),
    LayerNorm(LayerNorm<T>),
    RMSNorm(RMSNorm<T>),
    BatchNorm1d(BatchNorm1d<T>),
    PRelu(PRelu<T>),
    Residual(Box<ResidualBlock<T>>),
    Activation(Activation),
    Flatten,
    MaxPool2d(MaxPool2d),
    AvgPool2d(AvgPool2d),
    MaxPool1d(MaxPool1d),
    AvgPool1d(AvgPool1d),
    AdaptiveMaxPool1d(AdaptiveMaxPool1d),
    AdaptiveAvgPool1d(AdaptiveAvgPool1d),
    AdaptiveMaxPool2d(AdaptiveMaxPool2d),
    AdaptiveAvgPool2d(AdaptiveAvgPool2d),
    GlobalAvgPool1d,
    GlobalMaxPool1d,
    GlobalAvgPool2d,
    GlobalMaxPool2d,
    Lstm(Lstm<T>),
    Gru(Gru<T>),
    Attention(Attention),
    MultiHeadAttention(MultiHeadAttention<T>),
    Transformer(TransformerEncoderLayer<T>),
    SinusoidalPositionalEncoding(SinusoidalPositionalEncoding),
    RotaryPositionalEncoding(RotaryPositionalEncoding),
    Layer(Box<Layer<T>>)
}

impl<T: Float> Layer<T> {

    pub fn unwrapped(&self) -> &Self {
        match self {
            Self::Layer(layer) => layer.unwrapped(),
            layer => layer,
        }
    }

    /// Get the tensor params from the Layer
    pub fn params(&self) -> Vec<Tensor<T>> {
        match self {
            Self::Dense(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::Conv1d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::Conv2d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::ConvTranspose1d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::ConvTranspose2d(x) => vec![x.weights.clone(), x.bias.clone()],
            Self::LayerNorm(x) => vec![x.weight.clone(), x.bias.clone()],
            Self::RMSNorm(x) => vec![x.weight.clone()],
            Self::BatchNorm1d(x) => vec![x.weight.clone(), x.bias.clone()],
            Self::PRelu(x) => vec![x.weight.clone()],
            Self::Residual(x) => x.layers.iter().flat_map(Layer::params).collect(),
            Self::Lstm(x) => vec![x.w_ih.clone(), x.w_hh.clone(), x.b_ih.clone(), x.b_hh.clone()],
            Self::Gru(x) => vec![x.w_ih.clone(), x.w_hh.clone(), x.b_ih.clone(), x.b_hh.clone()],
            Self::MultiHeadAttention(x) => x.params(),
            Self::Transformer(x) => x.params(),
            Self::Layer(x) => x.params(),
            _ => Vec::new(),
        }
    }

    /// Get the total no of trainable params in the entire Layered Network
    pub fn param_count(&self) -> usize{
        let mut cnt = 0;
        self._param_cnt_helper(&mut cnt); 
        cnt
    }

    fn _param_cnt_helper(&self,cnt:&mut usize) {
        match self{
            Layer::AvgPool1d(x) => *cnt += x.param_count(),
            Layer::AvgPool2d(x) => *cnt += x.param_count(),
            Layer::BatchNorm1d(x) => *cnt += x.param_count(),
            Layer::Conv1d(x) => *cnt += x.param_count(),
            Layer::Conv2d(x) => *cnt += x.param_count(),
            Layer::Dense(x) => *cnt += x.param_count(),
            Layer::Dropout(x) => *cnt += x.param_count(),
            Layer::Activation(_) | Layer::Flatten | Layer::Identity(_) | Layer::Unflatten(_) | Layer::SinusoidalPositionalEncoding(_) | Layer::RotaryPositionalEncoding(_) | Layer::AdaptiveAvgPool1d(_) | Layer::AdaptiveAvgPool2d(_) | Layer::AdaptiveMaxPool1d(_) | Layer::AdaptiveMaxPool2d(_) | Layer::GlobalAvgPool1d | Layer::GlobalAvgPool2d | Layer::GlobalMaxPool1d | Layer::GlobalMaxPool2d | Layer::MaxPool1d(_) | Layer::MaxPool2d(_)=> *cnt += 0,
            Layer::LayerNorm(x) => *cnt += x.param_count(),
            Layer::PRelu(x) => *cnt += x.param_count(),
            Layer::Residual(x) => x.layers.iter().for_each(|x| x._param_cnt_helper(cnt)),
            Layer::ConvTranspose1d(x) => *cnt += x.param_count(),
            Layer::ConvTranspose2d(x) => *cnt += x.param_count(),
            Layer::Lstm(x) => *cnt += x.param_count(),
            Layer::Gru(x) => *cnt += x.param_count(),
            Layer::MultiHeadAttention(x) => *cnt += x.param_count(),
            Layer::Transformer(x) => *cnt += x.param_count(),
            Layer::Attention(x) => *cnt += x.param_count(),
            Layer::RMSNorm(x) => *cnt += x.param_count(),
            Layer::Layer(x) => *cnt += x.param_count()
        };
    }

    /// Set the params in the Layer Network
    pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {
        match self {
            Self::MultiHeadAttention(layer) => layer.set_params(params),
            Self::Transformer(layer) => layer.set_params(params),
            Self::Dense(layer) => {
                if params.len() != 2 { return Err(invalid("Dense layer requires weight and bias tensors")); }
                layer.set_parameters(params)
            }
            Self::Conv1d(layer) => layer.set_parameters(params),
            Self::Conv2d(layer) => layer.set_parameters(params),
            Self::ConvTranspose1d(layer) => layer.set_parameters(params),
            Self::ConvTranspose2d(layer) => layer.set_parameters(params),
            Self::Lstm(layer) => layer.set_parameters(params),
            Self::Gru(layer) => layer.set_parameters(params),

            Self::LayerNorm(layer) => set_wt_b(&mut layer.weight, &mut layer.bias, params),
            Self::RMSNorm(layer) => {
                if params.len() != 1 || params[0].shape() != layer.weight.shape() { return Err(invalid("RMS norm params shape mismatch")); }
                if params[0].device() != layer.weight.device() { return Err(invalid("RMSnorm layer requires weight on same device")); }
                layer.weight = params[0].clone();
                Ok(())
            },
            Self::BatchNorm1d(layer) => set_wt_b(&mut layer.weight, &mut layer.bias, params),
            Self::PRelu(layer) => {
                if params.len() != 1 || params[0].shape() != layer.weight.shape() { return Err(invalid("Prelu shape mismatch")); }
                if params[0].device() != layer.weight.device() { return Err(invalid("prelu layer requires weight on same device")); }
                layer.weight = params[0].clone();
                Ok(())
            },
            Self::Residual(block) => {
                // Get the total size of tensor coming into the layer from all children
                let expected: usize = block.layers.iter().map(|child| child.params().len()).sum();
                if params.len() != expected { return Err(invalid("Residual param count mismatch"));}
                let mut st = 0;
                for child in &mut block.layers {
                    let l = child.params().len();
                    if l > 0 {
                        child.set_params(&params[st..st + l])?;
                        st += l;
                    }
                }
                Ok(())
            },
            Self::Layer(z) => {
                z.set_params(params)?;
                Ok(())
            },
            _ if params.is_empty() => Ok(()),
            _ => Err(invalid("stateless layer cannot accept parameters")),
        }
    }

    /// The output size of Network 
    pub fn output_size(&self, input_features: Option<usize>) -> Option<usize> {
        match self {
            Self::Dense(x) => Some(x.output_size()),
            Self::Conv1d(x) => Some(x.out_channels),
            Self::Conv2d(x) => Some(x.out_channels),
            Self::ConvTranspose1d(x) => Some(x.out_channels),
            Self::ConvTranspose2d(x) => Some(x.out_channels),
            Self::Lstm(x) => Some(x.hidden_sz),
            Self::Gru(x) => Some(x.hidden_sz),
            Self::LayerNorm(x) => Some(x.features),
            Self::RMSNorm(x) => Some(x.features),
            Self::BatchNorm1d(x) => Some(x.features),
            Self::PRelu(x) => Some(x.features),
            Self::Flatten => None,
            Self::MultiHeadAttention(x) => Some(x.embed_dim),
            Self::Transformer(x) => Some(x.embed_dim),
            Self::Layer(z) => z.output_size(input_features),
            _ => input_features,
        }
    }

    pub fn input_size(&self) -> Option<usize>{
        match self {
            Self::Dense(x) => Some(x.input_size()),
            Self::Conv1d(x) => Some(x.in_channels),
            Self::Conv2d(x) => Some(x.in_channels),
            Self::ConvTranspose1d(x) => Some(x.in_channels),
            Self::ConvTranspose2d(x) => Some(x.in_channels),
            Self::Lstm(x) => Some(x.input_sz),
            Self::Gru(x) => Some(x.input_sz),
            Self::LayerNorm(x) => Some(x.input_size()),
            Self::RMSNorm(x) => Some(x.features),
            Self::BatchNorm1d(x) => Some(x.input_size()),
            Self::PRelu(x) => Some(x.features),
            Self::Residual(x) => x.layers.iter().find_map(Layer::input_size),
            Self::MultiHeadAttention(x) => Some(x.embed_dim),
            Self::Transformer(x) => Some(x.embed_dim),
            Self::Flatten | Self::Dropout(_) | Self::Identity(_) | Self::Activation(_) | Self::Attention(_) | Self::SinusoidalPositionalEncoding(_) | Self::RotaryPositionalEncoding(_) | Self::MaxPool1d(_) | Self::MaxPool2d(_) | Self::AvgPool1d(_) | Self::AvgPool2d(_) | Self::AdaptiveAvgPool1d(_) | Self::AdaptiveAvgPool2d(_) | Self::AdaptiveMaxPool1d(_) | Self::AdaptiveMaxPool2d(_) | Self::GlobalAvgPool1d | Self::GlobalAvgPool2d | Self::GlobalMaxPool1d | Self::GlobalMaxPool2d | Self::Unflatten(_) => None,
            Self::Layer(z) => z.input_size()
        }
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        match self {
            Self::Attention(layer) => layer.forward(input, input, input),
            Self::MultiHeadAttention(layer) => layer.forward(input),
            Self::Transformer(layer) => layer.forward(input),
            Self::SinusoidalPositionalEncoding(layer) => layer.forward(input),
            Self::RotaryPositionalEncoding(layer) => layer.forward(input),
            Self::Dense(layer) => layer.forward(input),
            Self::Conv1d(layer) => layer.forward(input),
            Self::Conv2d(layer) => layer.forward(input),
            Self::ConvTranspose1d(layer) => layer.forward(input),
            Self::ConvTranspose2d(layer) => layer.forward(input),
            Self::Lstm(layer) => layer.forward(input),
            Self::Gru(layer) => layer.forward(input),
            Self::Identity(_) => Ok(input.clone()),
            Self::Unflatten(layer) => unflatten(input,layer),
            Self::Dropout(_) => Ok(input.clone()),
            Self::Layer(z) => z.forward(input),
            Self::BatchNorm1d(layer) => {
                if input.ndim() != 2 { return Err(invalid("Batch norm expects [batch, features] input")); }
                validate_feature_input(input, layer.features, "batch norm")?;
                // ((x - mu)/sigma) * w + b
                input.sub(&layer.running_mean)?.div(&layer.running_var.add_scalar(layer.epsilon)?.sqrt()?)?.mul(&layer.weight)?.add(&layer.bias).map_err(Into::into)
            },
            Self::LayerNorm(layer) => {
                validate_feature_input(input, layer.features, "layer norm")?;
                // ((x - mu)/sigma) * w + b
                input.layer_norm(layer.epsilon)?.mul(&layer.weight)?.add(&layer.bias).map_err(Into::into)
            },
            Self::RMSNorm(layer) => {
                validate_feature_input(input,layer.features,"RMS norm")?;
                //  w * (x / ( sqrt(mean(x^2) + eps)))
                input.div(&input.square()?.mean(-1,true)?.add_scalar(layer.epsilon)?.sqrt()?)?.mul(&layer.weight).map_err(Into::into)
            },
            Self::Activation(activation) => activate_tensor(input, *activation),
            Self::PRelu(layer) => {
                validate_feature_input(input, layer.features, "PReLU")?;
                // input > 0: input else w * input
                input.gt(&input.zeros_like())?.where_cond(input, &input.mul(&layer.weight)?)
            },
            Self::Residual(block) => {
                let mut output = input.clone();
                for child in &block.layers { output = child.forward(&output)?; }
                if output.shape() != input.shape() { return Err(invalid("residual block must preserve the input shape")); }
                input.add(&output).map_err(Into::into)
            }
            Self::Flatten => flatten(input),
            Self::MaxPool2d(layer) => Ok(input.max_pool2d_with_indices(layer.kernel, layer.stride, layer.padding)?.0),
            Self::AvgPool2d(layer) => input.avg_pool2d(layer.kernel,layer.stride,layer.padding,layer.count_pad).map_err(Into::into),
            Self::MaxPool1d(layer) => {
                if input.ndim() != 3 { return Err(invalid("MaxPool1d expects [batch, channels, length] input")); }
                Ok(input.unsqueeze(2)?.max_pool2d_with_indices((1, layer.kernel_size),(1, layer.stride),(0, layer.padding),)?.0.squeeze(2)?)
            }
            Self::AvgPool1d(layer) => {
                if input.ndim() != 3 { return Err(invalid("AvgPool1d expects [batch, channels, length] input")); }
                input.unsqueeze(2)?.avg_pool2d((1, layer.kernel_size),(1, layer.stride),(0, layer.padding),layer.count_pad,)?.squeeze(2).map_err(Into::into)
            }
            Self::AdaptiveMaxPool1d(layer) => adaptive_pool1d(input,layer.output_size,true),
            Self::AdaptiveAvgPool1d(layer) => adaptive_pool1d(input,layer.output_size,false),
            Self::AdaptiveMaxPool2d(layer) => adaptive_pool2d(input,layer.output_size,true),
            Self::AdaptiveAvgPool2d(layer) => adaptive_pool2d(input,layer.output_size,false),
            Self::GlobalAvgPool2d => {
                if input.ndim() != 4 {return Err(invalid("GlobalAvgPool2D expects NCHW 4 rank input"));}
                input.mean(3, true)?.mean(2, true).map_err(Into::into)
            }
            Self::GlobalMaxPool2d => {
                if input.ndim() != 4 {
                    return Err(invalid("GlobalMaxPool2D expects NCHW 4 rank input"));
                }
                input.max(3, true)?.max(2, true).map_err(Into::into)
            }
            Self::GlobalAvgPool1d => {
                if input.ndim() != 3 {
                    return Err(invalid("GlobalAvgPool1D expects [batch, channels, length] input"));
                }
                input.mean(2, true).map_err(Into::into)
            }
            Self::GlobalMaxPool1d => {
                if input.ndim() != 3 {
                    return Err(invalid("GlobalMaxPool1D expects [batch, channels, length] input"));
                }
                input.max(2, true).map_err(Into::into)
            }
        }
    }

    /// Build the autograd graph 
    pub fn forward_graph(&mut self,input: &Comp<T>,training: bool,rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        match self {
            Self::Dense(layer) => {
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                Ok((apply_activation(&input.matmul(&w)?.add(&b)?, layer.activation)?, vec![w, b]))
            },
            Self::Layer(z) => { z.forward_graph(input, training, rng) },
            Self::Conv1d(layer) => {
                let x = input.data();
                validate_conv1d_input(&x, layer.in_channels)?;
                let x2d = input.unsqueeze(2)?;
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let w2d = w.reshape(&[layer.out_channels as isize,layer.in_channels as isize,1,layer.kernel_size as isize])?;
                let b2d = b.reshape(&[1, layer.out_channels as isize, 1, 1])?;
                let x_data = x2d.data();
                let w_data = w2d.data();
                let (stride, padding) = (layer.stride, layer.padding);
                let output = x_data.conv2d(&w_data,Some(&b2d.data()),(1,stride),(0, padding))?;
                let conv = Comp::from_op(output, vec![x2d.clone(), w2d, b2d], move |g| {
                    let (dx, dw, db) = x_data.conv2d_backward(&w_data, g, (1, stride), (0, padding))?;
                    Ok(vec![Some(dx), Some(dw), Some(db)])
                });
                Ok((apply_activation(& conv.squeeze(2)?, layer.activation)?, vec![w, b]))
            },
            Self::Conv2d(layer) => {
                let x = input.data();
                if x.ndim() != 4 || x.shape()[1] != layer.in_channels { return Err(invalid(format!("Conv2d expects [batch, {}, height, width], got {:?}",layer.in_channels,x.shape()))); }
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let w_data = w.data();
                let output = x.conv2d(&w_data, Some(&b.data()), layer.stride, layer.padding)?;
                let x = x;
                let weights_saved = w_data.clone();
                let (stride,padding) = (layer.stride,layer.padding);
                let conv = Comp::from_op(output,vec![input.clone(), w.clone(), b.clone()],move |g| {
                        let (dx, dw, db) = x.conv2d_backward(&weights_saved, g, stride, padding)?;
                        Ok(vec![Some(dx), Some(dw), Some(db)])
                    },
                );
                Ok((apply_activation(&conv, layer.activation)?, vec![w, b]))
            },
            Self::ConvTranspose2d(layer) => {
                let x = input.data();
                if x.ndim() != 4 || x.shape()[1] != layer.in_channels { return Err(invalid(format!("ConvTranspose2d expects [batch, {}, height, width], got {:?}",layer.in_channels,x.shape()))); }
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let x_data = x.clone();
                let w_data = w.data();
                let grad = x_data.conv_transpose2d(&w_data,layer.stride,layer.padding)?.add(&b.data())?;
                let (stride,padding) = (layer.stride,layer.padding);
                let conv = Comp::from_op(grad,vec![input.clone(),w.clone(),b.clone()],move |g| {
                    let (dx,dw,db) = x_data.conv_transpose2d_backward(&w_data,g,stride,padding)?;
                    Ok(vec![Some(dx),Some(dw),Some(db)])
                });
                Ok((apply_activation(&conv,layer.activation)?,vec![w,b]))
            },
            Self::ConvTranspose1d(layer) => {
                let x = input.data();
                validate_conv1d_input(&x,layer.in_channels)?;
                let x2d = input.unsqueeze(2)?;
                let w = Comp::leaf(layer.weights.clone());
                let b = Comp::leaf(layer.bias.clone());
                let w2d = w.unsqueeze(2)?;
                let b2d = b.reshape(&[1,layer.out_channels as isize,1,1])?;
                let x_data = x2d.data();
                let w_data = w2d.data();
                let grad = x_data.conv_transpose2d(&w_data,(1,layer.stride),(0,layer.padding))?.add(&b2d.data())?;
                let (stride,padding) = ((1,layer.stride),(0,layer.padding));
                let conv = Comp::from_op(grad,vec![x2d.clone(),w2d.clone(),b2d.clone()],move |g| {
                    let (dx,dw,db) = x_data.conv_transpose2d_backward(&w_data,g,stride,padding)?;
                    Ok(vec![Some(dx),Some(dw),Some(db)])
                });
                Ok((apply_activation(&conv.squeeze(2)?,layer.activation)?,vec![w,b]))
            },
            Self::Lstm(layer) => layer.forward_graph(input),
            Self::Gru(layer) => layer.forward_graph(input),
            Self::Attention(_) => Ok((Attention::forward_graph(input, input, input)?, Vec::new())),
            Self::MultiHeadAttention(layer) => layer.forward_graph(input),
            Self::Transformer(layer) => layer.forward_graph(input, training, rng),
            Self::SinusoidalPositionalEncoding(_) => {
                if input.ndim() != 3 || input.shape().iter().any(|&dim| dim == 0) { return Err(invalid("SinusoidalPositionalEncoding expects inputs of shape [batch, idx, features]")); }
                let (idx, embed_dim) = (input.shape()[1], input.shape()[2]);
                let positions = SinusoidalPositionalEncoding::encode::<T>(idx, embed_dim, input.data().device())?;
                Ok((input.add(&Comp::constant(positions))?,Vec::new()))
            },
            Self::RotaryPositionalEncoding(layer) => Ok((layer.forward_graph(input)?, Vec::new())),
            Self::Dropout(layer) => {
                if !training || layer.probability == 0.0 { return Ok((input.clone(), Vec::new())); }
                let data = input.data();
                let random = Tensor::<T>::rand(data.shape(), rng).to_device(data.device())?;
                // We multiply wiht 1/(1-p) to preeserve the mean, suggested by AI  
                let mask = random.gt(&Tensor::scalar(T::from_f64(layer.probability)).to_device(data.device())?)?.mul_scalar(T::from_f64(1.0 / (1.0 - layer.probability)))?;
                Ok((input.mul(&Comp::constant(mask))?, Vec::new()))
            },
            Self::LayerNorm(layer) => {
                let x = input.data();
                validate_feature_input(&x, layer.features, "layer norm")?;
                let w = Comp::leaf(layer.weight.clone());
                let b = Comp::leaf(layer.bias.clone());
                Ok(( input.layer_norm(layer.epsilon)?.mul(&w)?.add(&b)?, vec![w, b]))
            },
            Self::RMSNorm(layer) => {
                validate_feature_input(&input.data(),layer.features,"RMS norm")?;
                let w = Comp::leaf(layer.weight.clone());
                Ok((input.div(&input.square()?.mean(-1,true)?.add_scalar(layer.epsilon)?.sqrt()?)?.mul(&w)?,vec![w]))
            },
            Self::BatchNorm1d(layer) => {
                let x = input.data();
                if x.ndim() != 2 { return Err(invalid("Batch norm expects [batch, features] input")); }
                validate_feature_input(&x, layer.features, "batch norm")?;
                let w = Comp::leaf(layer.weight.clone());
                let b = Comp::leaf(layer.bias.clone());
                let z= if training {
                    let mean = input.mean(0, true)?;
                    let var = input.var(0, true, false)?;
                    // running = (1 - momentum)* running + momrntum * cur
                    layer.running_mean = layer.running_mean.mul_scalar(T::one() - layer.momentum)?.add(&mean.data().mul_scalar(layer.momentum)?)?;
                    layer.running_var = layer.running_var.mul_scalar(T::one() - layer.momentum)?.add(&var.data().mul_scalar(layer.momentum)?)?;
                    input.sub(&mean)?.div(&var.add_scalar(layer.epsilon)?.sqrt()?)?
                } else {
                    input.sub(&Comp::constant(layer.running_mean.clone()))?.div(&Comp::constant(layer.running_var.add_scalar(layer.epsilon)?.sqrt()?))?
                };
                Ok(( z.mul(&w)?.add(&b)?, vec![w, b]))
            },
            Self::PRelu(layer) => {
                validate_feature_input(&input.data(), layer.features, "PReLU")?;
                let w = Comp::leaf(layer.weight.clone());
                Ok((input.prelu(&w)?, vec![w]))
            },
            Self::Residual(block) => {
                let mut out = input.clone();
                let mut params = Vec::new();
                for c in &mut block.layers {
                    let (grad, child_params) = c.forward_graph(&out, training, rng)?;
                    out = grad;
                    params.extend(child_params);
                }
                if out.shape() != input.shape() { return Err(invalid("residual block has to have correct input shape[FATAL]")); }
                Ok((input.add(&out)?, params))
            },
            Self::MaxPool2d(layer) => {
                let x = input.data();
                let (grad, idxs) = x.max_pool2d_with_indices(layer.kernel, layer.stride, layer.padding)?;
                let x_data = x.clone();
                let idxs_data = idxs.clone();
                let (kernel, stride, padding) = (layer.kernel, layer.stride, layer.padding);
                let grad = Comp::from_op(grad, vec![input.clone()], move |g| {
                    Ok(vec![Some(x_data.max_pool2d_backward(&idxs_data,g,kernel,stride,padding)?)])
                });
                Ok((grad, Vec::new()))
            },
            Self::AvgPool2d(layer) => {
                let x = input.data();
                let grad = x.avg_pool2d(layer.kernel,layer.stride,layer.padding,layer.count_pad)?;
                let x_data = x.clone();
                let (kernel, stride, padding, count_include_pad) = (layer.kernel,layer.stride,layer.padding,layer.count_pad);
                let grad = Comp::from_op(grad, vec![input.clone()], move |g| {
                    Ok(vec![Some(x_data.avg_pool2d_backward(g,kernel,stride,padding,count_include_pad)?)])
                });
                Ok((grad, Vec::new()))
            },
            Self::MaxPool1d(layer) => {
                let x = input.data();
                if x.ndim() != 3 { return Err(invalid("MaxPool1d expects [batch, channels, length]")); }
                let x2d = input.unsqueeze(2)?;
                let x_data = x2d.data();
                let (grad, idxs) = x_data.max_pool2d_with_indices((1, layer.kernel_size),(1, layer.stride),(0, layer.padding))?;
                let idxs_data = idxs.clone();
                let (kernel, stride, padding) = ((1, layer.kernel_size),(1, layer.stride),(0, layer.padding));
                let ret = Comp::from_op(grad, vec![x2d], move |g| {
                    Ok(vec![Some(x_data.max_pool2d_backward(&idxs_data,g,kernel,stride,padding)?)])
                });
                Ok((ret.squeeze(2)?, Vec::new()))
            },
            Self::AvgPool1d(layer) => {
                let x = input.data();
                if x.ndim() != 3 { return Err(invalid("AvgPool1d expects [batch, channels, length]")); }
                let x2d = input.unsqueeze(2)?;
                let x_saved = x2d.data();
                let (kernel, stride, padding, include_pad) = ((1, layer.kernel_size),(1, layer.stride),(0, layer.padding),layer.count_pad);
                let grad = x_saved.avg_pool2d(kernel, stride, padding, include_pad)?;
                let grad = Comp::from_op(grad, vec![x2d], move |g| {
                    Ok(vec![Some(x_saved.avg_pool2d_backward(g,kernel,stride,padding,include_pad)?)])
                });
                Ok((grad.squeeze(2)?, Vec::new()))
            },
            Self::Activation(activation) => Ok((apply_activation(input, *activation)?, Vec::new())),
            Self::Flatten => Ok((input.reshape(&[input.shape()[0] as isize, -1])?, Vec::new())),
            Self::Identity(_) => Ok((input.clone(),Vec::new())),
            Self::Unflatten(layer) => Ok((unflatten_comp(input,layer)?,Vec::new())),
            Self::GlobalAvgPool2d => {
                if input.ndim() != 4 { return Err(invalid("GlobalAvgPool2D expects NCHW 4 rank input")); }
                Ok((input.mean(3, true)?.mean(2, true)?, Vec::new()))
            },
            Self::GlobalMaxPool2d => {
                if input.ndim() != 4 { return Err(invalid("GlobalMaxPool2D expects NCHW 4 rank input")); }
                Ok((input.max(3, true)?.max(2, true)?, Vec::new()))
            },
            Self::GlobalAvgPool1d => {
                if input.ndim() != 3 { return Err(invalid("GlobalAvgPool1D expects [batch, channels, length]")); }
                Ok((input.mean(2, true)?, Vec::new()))
            },
            Self::AdaptiveMaxPool1d(layer) => Ok((adaptive_pool1d_comp(input,layer.output_size,true)?,Vec::new())),
            Self::AdaptiveAvgPool1d(layer) => Ok((adaptive_pool1d_comp(input,layer.output_size,false)?,Vec::new())),
            Self::AdaptiveMaxPool2d(layer) => Ok((adaptive_pool2d_comp(input,layer.output_size,true)?,Vec::new())),
            Self::AdaptiveAvgPool2d(layer) => Ok((adaptive_pool2d_comp(input,layer.output_size,false)?,Vec::new())),
            Self::GlobalMaxPool1d => {
                if input.ndim() != 3 { return Err(invalid("GlobalMaxPoold1D expects [batch, channels, length]")) }
                Ok((input.max(2, true)?, Vec::new()))
            },
        }
    }
}

/// Initialise a tensor with the type of init or fin/fout params
pub fn initialize<T: Float>(shape: &[usize],fan_in: usize,fan_out: usize,initializer: Initializer,rng: &mut Rng) -> Result<Tensor<T>> {
    if shape.iter().any(|&d| d == 0) { return Err(invalid("Initializer shape dims be positive")); }
    let fi = fan_in.max(1) as f64;
    let fo = fan_out.max(1) as f64;
    let (mut value, scale, shift) = match initializer {
        Initializer::Zeros => (Tensor::zeros(shape), 0.0, 0.0),
        Initializer::Ones => (Tensor::ones(shape), 0.0, 0.0),
        Initializer::Constant(c) => {
            if !c.is_finite() { return Err(invalid("Const initializer must be finite")); }
            (Tensor::zeros(shape), 0.0, c)
        },
        Initializer::Uniform { bound } => {
            if !bound.is_finite() || bound < 0.0 { return Err(invalid("Uniform initializer must be finite and positive")); }
            (Tensor::rand(shape, rng), 2.0 * bound, -bound)
        },
        Initializer::Normal => (Tensor::randn(shape, rng), 1.0 / fi.sqrt(), 0.0), // 1/sqrt(fan_in) Suggested by AI for stable initialisation
        Initializer::HeNormal | Initializer::KaimingNormal => (Tensor::randn(shape,rng), (2.0 / fi).sqrt(), 0.0),
        Initializer::He | Initializer::KaimingUniform | Initializer::Kaimang | Initializer::HeUniform => (Tensor::rand(shape, rng),2.0 * (6.0 / fi).sqrt(),-(6.0 / fi).sqrt()),
        Initializer::Xavier | Initializer::Glorot=> (Tensor::randn(shape, rng), (2.0 / (fi + fo)).sqrt(), 0.0),
        Initializer::XavierUniform | Initializer::GlorotUniform => (Tensor::rand(shape,rng),2.0 * (6.0 / (fi + fo)).sqrt(),-(6.0 / (fi + fo)).sqrt()),
        Initializer::LeCunNormal => (Tensor::randn(shape,rng), 1.0 / fi.sqrt(), 0.0),
        Initializer::LeCunUniform => (Tensor::rand(shape, rng), 2.0 * (3.0 / fi).sqrt(), -(3.0/fi).sqrt()),
    };
    if scale != 0.0 { value = value.mul_scalar(T::from_f64(scale))?; }
    if shift != 0.0 { value = value.add_scalar(T::from_f64(shift))?; }
    Ok(value)
}

pub fn set_wt_b<T: Float>(weight: &mut Tensor<T>,bias: &mut Tensor<T>,params: &[Tensor<T>]) -> Result<()> {
    if params.len() != 2 { return Err(invalid("Norm layer requires weight and bias tensors"));}
    if params[0].shape() != weight.shape() || params[1].shape() != bias.shape() {return Err(invalid("Norm param shape aren't same"));}
    params[0].same_device(&params[1])?;
    if params[0].device() != weight.device() { return Err(invalid("Norm params are on diff device compared to layer"));}
    *weight = params[0].clone();
    *bias = params[1].clone();
    Ok(())
}

fn unflatten<T: Float>(input: &Tensor<T>,layer: &Unflatten) -> Result<Tensor<T>> { Ok(input.reshape(&unflatten_shape(input.shape(),layer)?)?) }
fn unflatten_comp<T: Float>(input: &Comp<T>,layer: &Unflatten) -> Result<Comp<T>> { Ok(input.reshape(&unflatten_shape(&input.shape(),layer)?)?) }

fn unflatten_shape(shape: &[usize],layer: &Unflatten) -> Result<Vec<isize>> {
    let dim = if layer.dim < 0 { shape.len() as isize + layer.dim } else { layer.dim }; // Negative indexing
    if dim < 0 || dim >= shape.len() as isize { return Err(invalid("Unflatten dims is out of range")); }
    let size = layer.unflattened_size.iter().fold(1usize,|acc,&dim| acc * dim);
    if shape[dim as usize] != size { return Err(invalid("Unflatten sizes doesnt multiply to selected dim")); }
    let mut output = shape.iter().map(|&x| x as isize).collect::<Vec<_>>();
    output.splice(dim as usize..=dim as usize,layer.unflattened_size.iter().map(|&x| x as isize));
    Ok(output)
}

fn adaptive_pool1d<T: Float>(input: &Tensor<T>,output_size: usize,max: bool) -> Result<Tensor<T>> {
    if input.ndim() != 3 { return Err(invalid("AdaptivePool1d expects [batch, channels, length]")); }
    if output_size == 0 { return Err(invalid("AdaptivePool1d output size must be positive")); }
    let len = input.shape()[2];
    let mut outputs = Vec::with_capacity(output_size);
    for i in 0..output_size {
        let st = i * len / output_size;
        let ed = ((i + 1) * len + output_size - 1) / output_size;
        if ed <= st { return Err(invalid("Adaptive1d Poolling window is empty")); }
        let bin = input.narrow(2,st,ed-st)?;
        outputs.push(if max { bin.max(2,true)? } else { bin.mean(2,true)? });
    }
    Tensor::cat(& outputs.iter().collect::<Vec<_>>(),2).map_err(Into::into)
}

fn adaptive_pool2d<T: Float>(input: &Tensor<T>,output_size: (usize,usize),max: bool) -> Result<Tensor<T>> {
    if input.ndim() != 4 { return Err(invalid("AdaptivePool2d expects [batch, channels, height, width]")); }
    if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("AdaptivePool2d output dims must be positive")); }
    let (h,w) = (input.shape()[2],input.shape()[3]);
    let mut rows = Vec::with_capacity(output_size.0);
    for y in 0..output_size.0 {
        let y0 = y * h / output_size.0;
        let y1 = ((y + 1) * h + output_size.0 - 1) / output_size.0;
        if y1 <= y0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
        let mut cols = Vec::with_capacity(output_size.1);
        for x in 0..output_size.1 {
            let x0 = (x * w) / output_size.1;
            let x1 = ((x + 1) * w + output_size.1 - 1) / output_size.1;
            if x1 <= x0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
            let bin = input.narrow(2,y0,y1-y0)?.narrow(3,x0,x1-x0)?;
            cols.push(if max { bin.max(3,true)?.max(2,true)? } else { bin.mean(3,true)?.mean(2,true)? });
        }
        rows.push(Tensor::cat(&cols.iter().collect::<Vec<_>>(),3)?);
    }
    Tensor::cat(& rows.iter().collect::<Vec<_>>(),2).map_err(Into::into)
}

fn adaptive_pool1d_comp<T: Float>(input: &Comp<T>,output_size: usize,max: bool) -> Result<Comp<T>> {
    let shape = input.shape();
    if shape.len() != 3 { return Err(invalid("AdaptivePool1d expects [batch, channels, length]")); }
    if output_size == 0 { return Err(invalid("AdaptivePool1d output size must be positive")); }
    let mut outputs = Vec::with_capacity(output_size);
    for i in 0..output_size {
        let start = i * shape[2] / output_size;
        let end = ((i + 1) * shape[2] + output_size - 1) / output_size;
        if end <= start { return Err(invalid("Adaptive pool output size exceeds input size")); }
        let bin = input.narrow(2,start,end-start)?;
        outputs.push(if max { bin.max(2,true)? } else { bin.mean(2,true)? });
    }
    let refs = outputs.iter().collect::<Vec<_>>();
    Comp::cat(&refs,2).map_err(Into::into)
}

fn adaptive_pool2d_comp<T: Float>(input: &Comp<T>,output_size: (usize,usize),max: bool) -> Result<Comp<T>> {
    let shape = input.shape();
    if shape.len() != 4 { return Err(invalid("AdaptivePool2d expects [batch, channels, height, width]")); }
    if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dims must be positive")); }
    let mut rows = Vec::with_capacity(output_size.0);
    for y in 0..output_size.0 {
        let y0 = y * shape[2] / output_size.0;
        let y1 = ((y + 1) * shape[2] + output_size.0 - 1) / output_size.0;
        if y1 <= y0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
        let mut cols = Vec::with_capacity(output_size.1);
        for x in 0..output_size.1 {
            let x0 = x * shape[3] / output_size.1;
            let x1 = ((x + 1) * shape[3] + output_size.1 - 1) / output_size.1;
            if x1 <= x0 { return Err(invalid("Adaptive pool output size exceeds input size")); }
            let bin = input.narrow(2,y0,y1-y0)?.narrow(3,x0,x1-x0)?;
            cols.push(if max { bin.max(3,true)?.max(2,true)? } else { bin.mean(3,true)?.mean(2,true)? });
        }
        rows.push(Comp::cat(&cols.iter().collect::<Vec<_>>(),3)?);
    }
    Comp::cat(&rows.iter().collect::<Vec<_>>(),2).map_err(Into::into)
}

// Do forward pass
pub(crate) fn activate_tensor<T: Float>(x: &Tensor<T>,activation: Activation) -> Result<Tensor<T>> {
    validate_activation(activation)?;
    Ok(match activation {
        Activation::None | Activation::Linear => x.clone(),
        Activation::Relu => x.relu()?,
        Activation::LeakyRelu(a) => x.lrelu(T::from_f64(a))?,
        Activation::Sigmoid => x.sigmoid()?,
        Activation::Tanh => x.tanh()?,
        Activation::Gelu => x.gelu()?,
        Activation::Elu(a) => x.elu(T::from_f64(a))?,
        Activation::Selu => x.selu(T::from_f64(1.0507009873554805),T::from_f64(1.6732632423543772))?,
        Activation::SiLu => x.silu()?,
        Activation::Softplus => x.softplus()?,
        Activation::Mish => x.mish()?,
        Activation::Softsign => x.softsign()?,
        Activation::HardSigmoid => x.hardsigmoid()?,
        Activation::HardTanh { min, max } => x.hardtanh(T::from_f64(min), T::from_f64(max))?,
        Activation::Softmax => x.softmax(-1)?,
    })
}

// Do backward pass
pub(crate) fn apply_activation<T: Float>(x: &Comp<T>, activation: Activation) -> Result<Comp<T>> {
    validate_activation(activation)?;
    Ok(match activation {
        Activation::None | Activation::Linear => x.clone(),
        Activation::Relu => x.relu()?,
        Activation::LeakyRelu(a) => x.lrelu(T::from_f64(a))?,
        Activation::Sigmoid => x.sigmoid()?,
        Activation::Tanh => x.tanh()?,
        Activation::Gelu => x.gelu()?,
        Activation::Elu(a) => x.elu(T::from_f64(a))?,
        Activation::Selu => x.selu(T::from_f64(1.0507009873554805),T::from_f64(1.6732632423543772))?,
        Activation::SiLu => x.silu()?,
        Activation::Softplus => x.softplus()?,
        Activation::Mish => x.mish()?,
        Activation::Softsign => x.softsign()?,
        Activation::HardSigmoid => x.hardsigmoid()?,
        Activation::HardTanh { min, max } => x.hardtanh(T::from_f64(min), T::from_f64(max))?,
        Activation::Softmax => x.softmax(-1)?,
    })
}
```

### `src/layers/attention.rs`

- 12,960 bytes; 227 lines; SHA-256 `7a03a5bc92707cdaf08808df1858a48c89bce9be162e5767bb28fd4f383a9eaa`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{
    Activation, Initializer, Result,
    common::invalid,
    layer::apply_activation,
    layers::basic::{Dense, LayerNorm},
    layers::positional::RotaryPositionalEncoding,
};

/// Normal Attention
/// Inputs: [batch, idx, features]
#[derive(Clone, Copy, Debug, Default)]
pub struct Attention;
pub type SelfAttention = Attention;

impl Attention {
    /// Make a new Attention layer
    pub fn new() -> Self { Self }

    /// Fwd pass softmax((Q * K_T)/ sqrt(key_feature)) * V
    pub fn forward<T: Float>(&self, query: &Tensor<T>, key: &Tensor<T>, value: &Tensor<T>) -> Result<Tensor<T>> { Ok(Self::forward_graph(&Comp::constant(query.clone()), &Comp::constant(key.clone()), &Comp::constant(value.clone()))?.data()) }

    /// Comp graph cvreation
    pub fn forward_graph<T: Float>(query: &Comp<T>, key: &Comp<T>, value: &Comp<T>) -> Result<Comp<T>> {
        if query.ndim() != 3 || key.ndim() != 3 || value.ndim() != 3 { return Err(invalid("Attention expects Q,K,V of shape [batch, idx, features]")); }
        let (qs, ks, vs) = (query.shape(), key.shape(), value.shape());
        if qs[0] != ks[0] || ks[0] != vs[0] || ks[1] != vs[1] || ks[2] != qs[2] { return Err(invalid("Attention batch,  K,V , or Q,K dims do not match")); }
        query.data().same_device(&key.data())?;
        query.data().same_device(&value.data())?;
        let w = query.matmul(&key.transpose(1, 2)?)?.div_scalar(T::from_f64((qs[2] as f64).sqrt()))?.softmax(-1)?;
        w.matmul(value).map_err(Into::into)
    }
    
    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

/// Multi head attention with learned Q, K, V, and output projections
/// Input: [batch, idx, embed_dim]
#[derive(Clone, Debug)]
pub struct MultiHeadAttention<T: Float> {
    pub embed_dim: usize,
    pub n_heads: usize,
    pub causal: bool,
    pub q: Dense<T>,
    pub k: Dense<T>,
    pub v: Dense<T>,
    pub output: Dense<T>,
}
pub type MultiheadAttention<T> = MultiHeadAttention<T>;
pub type MHAttention<T> = MultiHeadAttention<T>;
pub type MHA<T> = MultiHeadAttention<T>;

impl<T: Float> MultiHeadAttention<T> {
    /// No causal mask
    pub fn new(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, false) }

    /// With causal mask
    pub fn new_causal(embed_dim: usize, num_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> { Self::new_with_causal(embed_dim, num_heads, initializer, rng, device, true) }
    
    fn new_with_causal(embed_dim: usize, n_heads: usize, initializer: Initializer, rng: &mut Rng, device: Device, causal: bool) -> Result<Self> {
        if embed_dim == 0 || n_heads == 0 || embed_dim % n_heads != 0 { return Err(invalid("MultiHeadAttention requires non zero embed_dim divisible by n_heads")); }
        let mut proj = || Dense::new_with_initializers(embed_dim, embed_dim, Activation::None, initializer, Initializer::Zeros, rng, device);
        Ok(Self { embed_dim, n_heads, causal, q: proj()?, k: proj()?, v: proj()?, output: proj()? })
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }

    /// Fwd pass backprop graph
    pub fn forward_graph(&self, input: &Comp<T>) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        self.forward_graph_with_rope(input, None)
    }

    /// Fwd pass with rotary positional encoding applied to the query and key projections.
    pub fn forward_graph_with_rope(&self, input: &Comp<T>, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        validate(input, self.embed_dim, "MultiHeadAttention")?;
        input.data().same_device(&self.q.weights)?;
        let (q, qw, qb) = dense_graph(input, &self.q)?;
        let (k, kw, kb) = dense_graph(input, &self.k)?;
        let (v, vw, vb) = dense_graph(input, &self.v)?;
        let (batch, idx, head_dim) = (input.shape()[0], input.shape()[1], self.embed_dim / self.n_heads);
        // Convert from [batch,idx,embed_dim] to [batch,head_idx,idx,head_size] // where embed_dim = n_head * head_size
        let split_heads = |x: Comp<T>| -> Result<Comp<T>> {
            x.reshape(&[batch as isize, idx as isize, self.n_heads as isize, head_dim as isize])?.permute(&[0, 2, 1, 3])
        };
        let apply_rope = |x: Comp<T>| -> Result<Comp<T>> {
            let x = split_heads(x)?;
            if let Some(rope) = rope {
                if head_dim % 2 != 0 { return Err(invalid("RoPE requires an even attention head dimension")); }
                let x = x.reshape(&[(batch * self.n_heads) as isize, idx as isize, head_dim as isize])?;
                Ok(rope.forward_graph(&x)?.reshape(&[batch as isize, self.n_heads as isize, idx as isize, head_dim as isize])?)
            } else { Ok(x) }
        };
        let q = apply_rope(q)?;
        let k = apply_rope(k)?;
        let v = split_heads(v)?;
        // attention softmax(q * k_T / root(d)) * v
        let mut scores = q.matmul(&k.transpose(2, 3)?)?.div_scalar(T::from_f64((head_dim as f64).sqrt()))?; // [batch,head_idx,idx,idx]
        if self.causal {
            let mask = Tensor::ones(&[idx,idx]).tril(0)?.to_device(input.data().device())?;
            let mask = Comp::constant(mask.reshape(&[1, 1, idx as isize, idx as isize])?.expand(&[batch, self.n_heads, idx,idx])?); // Convert the mask from [ idx,idx] to [batch,head_idx,idx,idx]
            let VLARGE = T::from_f64(-1.0e9);
            // apply mask and set the causal masked out values to vbery non negative number for softmax to zero those out since e^vlarge_neg = 0 so sofmtax prob = 0/smthn+0 = 0
            scores = scores.mul(&mask)?.add(&Comp::constant(Tensor::ones(&[batch, self.n_heads, idx, idx]).to_device(input.data().device())?.sub(&mask.data())?.mul_scalar(VLARGE)?))?;
        }
        let attention= scores.softmax(-1)?.matmul(&v)?.permute(&[0, 2, 1, 3])?.reshape(&[batch as isize, idx as isize, self.embed_dim as isize])?; // Convert back to input dim
        let (result, ow, ob) = dense_graph(&attention, &self.output)?;
        Ok((result, vec![qw, qb, kw, kb, vw, vb, ow, ob]))
    }

    /// Get params of MHA
    pub fn params(&self) -> Vec<Tensor<T>> { [&self.q, &self.k, &self.v, &self.output].into_iter().flat_map(|d| [d.weights.clone(), d.bias.clone()]).collect() }

    /// Set the params
    pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 8 { return Err(invalid("MultiHeadAttention requires 8 param tensors")); }
        for (i, projection) in [&mut self.q, &mut self.k, &mut self.v, &mut self.output].into_iter().enumerate() { projection.set_parameters(&params[i * 2..i * 2 + 2])?; }
        Ok(())
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }
}

/// Transformer: Attention and a FFN
#[derive(Clone, Debug)]
pub struct TransformerEncoderLayer<T: Float> {
    pub embed_dim: usize,
    pub ffn_dim: usize,
    pub attention: MultiHeadAttention<T>,
    pub ffn_in: Dense<T>,
    pub ffn_out: Dense<T>,
    pub norm_attention: LayerNorm<T>,
    pub norm_ffn: LayerNorm<T>,
    pub dropout: f64,
}
pub type TransformerLayer<T> = TransformerEncoderLayer<T>;
pub type TransformerBlock<T> = TransformerEncoderLayer<T>;
pub type Transformer<T> = TransformerEncoderLayer<T>;

impl<T: Float> TransformerEncoderLayer<T> {

    /// Creates a new TransformerEncoder
    pub fn new(embed_dim: usize, num_heads: usize, ffn_dim: usize, dropout: f64, initializer: Initializer, rng: &mut Rng, device: Device) -> Result<Self> {
        if ffn_dim == 0 || !dropout.is_finite() || !(0.0..1.0).contains(&dropout) { return Err(invalid("Transformer ffn_dim must be positive and dropout in [0, 1)")); }
        // FFN: in -> relu -> out
        Ok(Self {embed_dim, ffn_dim,attention: MultiHeadAttention::new(embed_dim, num_heads, initializer, rng, device)?,ffn_in: Dense::new_with_initializers(embed_dim, ffn_dim, Activation::Relu, initializer, Initializer::Zeros, rng, device)?,ffn_out: Dense::new_with_initializers(ffn_dim, embed_dim, Activation::None, initializer, Initializer::Zeros, rng, device)?,norm_attention: LayerNorm::new(embed_dim, T::from_f64(1e-5), device)?,norm_ffn: LayerNorm::new(embed_dim, T::from_f64(1e-5), device)?,dropout})
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()), false, &mut Rng::seed(0))?.0.data()) }

    /// Input is Postional embeeding
    /// in -> MHA -> Layernorn(MHA+in) -> FFN -> Layernorm(Layernorn(MHA+in)+FFN) 
    pub fn forward_graph(&self, input: &Comp<T>, training: bool, rng: &mut Rng) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        self.forward_graph_with_rope(input, training, rng, None)
    }

    /// GPT-style forward pass with RoPE applied to Q/K before causal attention.
    pub fn forward_graph_with_rope(&self, input: &Comp<T>, training: bool, rng: &mut Rng, rope: Option<&RotaryPositionalEncoding>) -> Result<(Comp<T>, Vec<Comp<T>>)> {
        validate(input, self.embed_dim, "Transformer")?;
        let (attention, mut params) = self.attention.forward_graph_with_rope(input, rope)?;
        let attention = apply_dropout(&attention, self.dropout, training, rng)?;
        let x = layer_norm_graph(&input.add(&attention)?, &self.norm_attention, &mut params)?;
        let (ffn, fw, fb) = dense_graph(&x, &self.ffn_in)?;
        params.extend([fw, fb]);
        let ffn = apply_dropout(&ffn, self.dropout, training, rng)?;
        let (ffn, fw, fb) = dense_graph(&ffn, &self.ffn_out)?;
        params.extend([fw, fb]);
        let ffn = apply_dropout(&ffn, self.dropout, training, rng)?;
        let ret = layer_norm_graph(&x.add(&ffn)?, &self.norm_ffn, &mut params)?;
        Ok((ret, params))
    }

    /// Get the params as Vec of tensor
    pub fn params(&self) -> Vec<Tensor<T>> {
        let mut params = self.attention.params();
        params.extend([self.norm_attention.weight.clone(), self.norm_attention.bias.clone(), self.ffn_in.weights.clone(), self.ffn_in.bias.clone(), self.ffn_out.weights.clone(), self.ffn_out.bias.clone(), self.norm_ffn.weight.clone(), self.norm_ffn.bias.clone()]);
        params
    }

    /// Set the params
    pub fn set_params(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 16 { return Err(invalid("TransformerEncoder requires 16 param tensors")); }
        self.attention.set_params(&params[..8])?;
        set_norm(&mut self.norm_attention, &params[8..10])?;
        self.ffn_in.set_parameters(&params[10..12])?;
        self.ffn_out.set_parameters(&params[12..14])?;
        set_norm(&mut self.norm_ffn, &params[14..16])
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum() }
}

fn validate<T: Float>(input: &Comp<T>, features: usize, name: &str) -> Result<()> { if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != features { return Err(invalid(format!("{name} expects [batch, idx, {features}], got {:?}", input.shape()))); } else {Ok(())}}

fn dense_graph<T: Float>(input: &Comp<T>, dense: &Dense<T>) -> Result<(Comp<T>, Comp<T>, Comp<T>)> {
    let (w,b) = (Comp::leaf(dense.weights.clone()),Comp::leaf(dense.bias.clone()));
    Ok((apply_activation(&input.matmul(&w)?.add(&b)?, dense.activation)?, w, b))
}

fn layer_norm_graph<T: Float>(input: &Comp<T>, norm: &LayerNorm<T>, params: &mut Vec<Comp<T>>) -> Result<Comp<T>> {
    let (w,b) = (Comp::leaf(norm.weight.clone()),Comp::leaf(norm.bias.clone()));
    params.extend([w.clone(), b.clone()]);
    Ok(input.layer_norm(norm.epsilon)?.mul(&w)?.add(&b)?)
}

fn apply_dropout<T: Float>(input: &Comp<T>, probability: f64, training: bool, rng: &mut Rng) -> Result<Comp<T>> {
    if !training || probability == 0.0 { return Ok(input.clone()); }
    let data = input.data();
    let rnd = Tensor::<T>::rand(data.shape(), rng).to_device(data.device())?;
    let mask = rnd.gt(&Tensor::scalar(T::from_f64(probability)).to_device(data.device())?)?.mul_scalar(T::from_f64(1.0 / (1.0 - probability)))?;
    input.mul(&Comp::constant(mask)).map_err(Into::into)
}

fn set_norm<T: Float>(norm: &mut LayerNorm<T>, params: &[Tensor<T>]) -> Result<()> {
    if params.len() != 2 || params[0].shape() != norm.weight.shape() || params[1].shape() != norm.bias.shape() { return Err(invalid("Transformer layer norm parameter shape mismatch")); }
    params[0].same_device(&params[1])?;
    if params[0].device() != norm.weight.device() { return Err(invalid("Transformer params and layer must be on same device")); }
    norm.weight = params[0].clone();
    norm.bias = params[1].clone();
    Ok(())
}
```

### `src/layers/basic.rs`

- 11,871 bytes; 333 lines; SHA-256 `34594a358a58c61805a404b8e01a6ac4a5cd40386f3b3e2d4c0bf433277dadf3`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Activation, Initializer, Result, common::{invalid, validate_activation, validate_feature_input}, layer::{Layer, activate_tensor, initialize}};

/// Identity layer
#[derive(Clone, Copy, Debug, Default)]
pub struct Identity;

impl Identity {

    /// Creates a new Identity layer
    pub fn new() -> Self { Self }
    
    /// No of trainable params in layer
    pub fn param_count(&self) -> usize { 0 }
}

/// Unflatten layer
#[derive(Clone, Debug)]
pub struct Unflatten {
    pub dim: isize,
    pub unflattened_size: Vec<usize>,
}

impl Unflatten {

    /// Creates a new Unflatten layer
    pub fn new(dim: isize,unflattened_size: Vec<usize>) -> Result<Self> {
        if unflattened_size.is_empty() || unflattened_size.contains(&0) { return Err(invalid("Unflatten dimensions must be positive and non zero")); }
        Ok(Self {dim,unflattened_size})
    }

    /// No of trainable params in layer
    pub fn param_count(&self) -> usize { 0 }
}

/// Dense layer
#[derive(Debug,Clone)]
pub struct Dense<T: Float> {
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type Linear<T> = Dense<T>;

impl<T: Float> Dense<T> {

    /// Create a new Dense layer
    pub fn new(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<Self> { Self::new_on(input_size,output_size,activation,initializer,rng,Device::Cpu) }

    /// Create a new Dense layer on device
    pub fn new_on(input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> { Self::new_with_initializers(input_size,output_size,activation,initializer,Initializer::Zeros,rng,device) }

    /// The input size expected
    pub fn input_size(&self) -> usize { self.weights.shape()[0]}

    /// The output size expected
    pub fn output_size(&self) -> usize { self.weights.shape()[1]}

    /// No of trainable params
    pub fn param_count(&self) -> usize{ (1 + self.input_size()) * self.output_size() }

    /// Create a new Dense layer with a specfic Initialiser
    pub fn new_with_initializers(input_size: usize,output_size: usize,activation: Activation,weight_init: Initializer,bias_init: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if input_size == 0 || output_size == 0 { return Err(invalid("Dense layer dims have be positive")); }
        validate_activation(activation)?;
        let weights = initialize(&[input_size, output_size],input_size,output_size,weight_init,rng,)?.to_device(device)?;
        let bias = initialize(&[1, output_size], input_size, output_size, bias_init, rng)?.to_device(device)?;
        Ok(Self {weights,bias,activation})
    }

    /// Move layer to the dev
    pub fn to_device(&mut self,dev: Device) -> Result<()>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Set the params
    pub fn set_params(&mut self, weights: Tensor<T>, bias: Tensor<T>) -> Result<()> {
        if weights.shape() != self.weights.shape() { return Err(invalid(format!("Expected weight shape {:?}, got {:?}",self.weights.shape(),weights.shape()))); }
        if bias.shape() != self.bias.shape() { return Err(invalid(format!("Expected bias shape {:?}, got {:?}",self.bias.shape(),bias.shape()))); }
        weights.same_device(&bias)?;
        if weights.device() != self.weights.device() { return Err(invalid("New params aren't on same device as layer")); }
        self.weights = weights;
        self.bias = bias;
        Ok(())
    }

    /// Set the params([w,b])
    pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()>{
        if params.len() != 2 {return Err(invalid("Params isnt of proper len Expected: &[w,b]"))}
        let (weights,bias) = (params[0].clone(),params[1].clone());
        if weights.shape() != self.weights.shape() { return Err(invalid(format!("Expected weight shape {:?}, got {:?}",self.weights.shape(),weights.shape()))); }
        if bias.shape() != self.bias.shape() { return Err(invalid(format!("Expected bias shape {:?}, got {:?}",self.bias.shape(),bias.shape()))); }
        weights.same_device(&bias)?;
        if weights.device() != self.weights.device() { return Err(invalid("New params aren't on same device as layer")); }
        self.weights = weights;
        self.bias = bias;
        Ok(())       
    }

    /// Fwd pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_feature_input(input, self.input_size(), "dense")?;
        input.same_device(&self.weights)?;
        activate_tensor(&input.matmul(&self.weights)?.add(&self.bias)?,self.activation)
    }
}

/// Layer norm
#[derive(Clone,Debug)]
pub struct LayerNorm<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
    pub bias: Tensor<T>,
    pub epsilon: T,
}

impl<T: Float> LayerNorm<T> {

    /// Create a new Layernorm layer
    pub fn new(features: usize, epsilon: T, device: Device) -> Result<Self> {
        if features == 0 || epsilon <= T::zero() { return Err(invalid("Layer norm features and epsilon must be positive")); }
        Ok(Self {features,weight: Tensor::ones(&[1, features]).to_device(device)?,bias: Tensor::zeros(&[1, features]).to_device(device)?,epsilon})
    }

    /// Set the params 
    pub fn set_params(&mut self,features: usize,epsilon: T) {
        self.epsilon = epsilon;
        self.features = features;
        self.weight = Tensor::ones(&[1,features]);
        self.bias = Tensor::zeros(&[1,features]);
    }

    /// Move the layer to dev
    pub fn to_device(&mut self,dev:Device) -> Result<()>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Input size of the layer
    pub fn input_size(&self) -> usize {self.features}

    /// Output size of the layer
    pub fn output_size(&self) -> usize {self.features}

    /// No of trainavble params
    pub fn param_count(&self) -> usize {self.features * 2}
}

/// Batch norm for [batch, features]
#[derive(Clone,Debug)]
pub struct BatchNorm1d<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
    pub bias: Tensor<T>,
    pub running_mean: Tensor<T>,
    pub running_var: Tensor<T>,
    pub epsilon: T,
    pub momentum: T,
}
pub type BatchNorm<T> = BatchNorm1d<T>;
pub type BatchNorm1D<T> = BatchNorm1d<T>;

impl<T: Float> BatchNorm1d<T> {

    /// Create a new Batchnorm1D layer
    pub fn new(features: usize, epsilon: T, momentum: T, device: Device) -> Result<Self> {
        if features == 0 || epsilon <= T::zero() || momentum < T::zero() || momentum > T::one() { return Err(invalid("Batch norm requires positive features,epsilon and momentum in [0, 1]")); }
        Ok(Self {features,weight: Tensor::ones(&[1, features]).to_device(device)?,bias: Tensor::zeros(&[1, features]).to_device(device)?,running_mean: Tensor::zeros(&[1, features]).to_device(device)?,running_var: Tensor::ones(&[1, features]).to_device(device)?,epsilon,momentum})
    }

    /// Move the layer to dev
    pub fn to_device(&mut self,dev:Device) -> Result<()>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        self.running_mean = self.running_mean.to_device(dev)?;
        self.running_var = self.running_var.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weight = self.weight.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Input size of the layer
    pub fn input_size(&self) -> usize {self.features}

    /// Output size of the layer
    pub fn output_size(&self) -> usize {self.features}

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.features * 2}

}

/// Dropout layer
#[derive(Clone, Copy, Debug)]
pub struct Dropout {
    pub probability: f64,
}

impl Dropout {

    /// Create a new Dropout layer
    pub fn new(probability: f64) -> Result<Self> {
        if !probability.is_finite() || !(0.0..1.0).contains(&probability) {return Err(invalid("Dropout prob must be in [0, 1)"));}
        Ok(Self { probability })
    }

    /// Chaining op for setting probability
    pub fn with_prob(mut self,probability: f64) -> Self{
        self.probability = probability;
        self
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }

}

/// Skip connection
#[derive(Clone,Debug)]
pub struct ResidualBlock<T: Float> {
    pub layers: Vec<Layer<T>>,
}
pub type Skip<T> = ResidualBlock<T>;
pub type Residual<T> = ResidualBlock<T>;

impl<T: Float> ResidualBlock<T> {

    /// Create a new Residualblock layer
    pub fn new(layers: Vec<Layer<T>>) -> Result<Self> {
        if layers.is_empty() { return Err(invalid("Residual block must contain at least 1 layer")); }
        Ok(Self { layers })
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

/// PReLU with learned negative slope per feature
#[derive(Clone,Debug)]
pub struct PRelu<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
}
pub type Prelu<T> = PRelu<T>;

impl<T: Float> PRelu<T> {

    /// Create a new Prelu layer
    pub fn new(features: usize, device: Device) -> Result<Self> {
        if features == 0 { return Err(invalid("PReLU feature count must be positive"));}
        Ok(Self {features,weight: Tensor::fill(&[1, features], T::from_f64(0.25)).to_device(device)?})
    }

    /// Move the layer to the dev
    pub fn to_device(&mut self,dev: Device) -> Result<()>{
        self.weight = self.weight.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weight = self.weight.to_device(dev)?;
        Ok(self)
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize{ self.features }

}

#[derive(Clone,Debug)]
pub struct RmsNorm<T: Float> {
    pub features: usize,
    pub weight: Tensor<T>,
    pub epsilon: T,
}
pub type RMSNorm<T> = RmsNorm<T>;

impl<T: Float> RmsNorm<T> {

    /// Create a new RMSNorm layer
    pub fn new(features: usize,epsilon: T,device: Device) -> Result<Self> {
        if features == 0 || epsilon <= T::zero() { return Err(invalid("RMS norm features and epsilon must be positive")); }
        Ok(Self {features,weight: Tensor::ones(&[1, features]).to_device(device)?,epsilon})
    }

    /// Move layer to dev
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weight = self.weight.to_device(dev)?;
        Ok(())
    }  

    /// Chaining op to move to dev
    pub fn with_device(mut self,dev: Device) -> Result<Self> {
        self.weight = self.weight.to_device(dev)?;
        Ok(self)
    }

    /// Set the params[weight]
    pub fn set_params(&mut self,weight: Tensor<T>) -> Result<()> {
        if weight.shape() != self.weight.shape() { return Err(invalid("RMS norm weight shape mismatch")); }
        if weight.device() != self.weight.device() { return Err(invalid("RMS norm weight is on a different device")); }
        self.weight = weight;
        Ok(())
    }

    // No of trainable params 
    pub fn param_count(&self) -> usize { self.features }
}
```

### `src/layers/cnn.rs`

- 26,007 bytes; 732 lines; SHA-256 `eaabdbb9352b48e21ab424b480c6c5eb20a60b463211daf0b76fb9fbd62b987a`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Activation, Initializer, Result, common::{invalid, validate_activation}, layer::{activate_tensor, initialize}};

/// 2D convolution layer
/// Input & Output = [batch_sz,channels,height,width]
/// Kernel = [output_channels,input_channels,height,width]
#[derive(Clone,Debug)]
pub struct Conv2d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
    pub weights: Tensor<T>,
    pub bias: Tensor<T>, // [1, output_channels, 1, 1]
    pub activation: Activation,
}
pub type Conv2D<T> = Conv2d<T>;

impl<T: Float> Conv2d<T> {
    /// Create a new Conv2D layer
    pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0{ return Err(invalid("Conv channels, kernel, and strides must be positive")); }
        validate_activation(activation)?;
        let fan_in = in_channels * kernel.0 * kernel.1;
        let fan_out = out_channels * kernel.0 * kernel.1;
        let weights = initialize(&[out_channels, in_channels, kernel.0, kernel.1],fan_in,fan_out,initializer,rng,)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel,stride,padding,weights,bias,activation})
    }

    /// Conv2D forward pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        if input.ndim() != 4 || input.shape()[1] != self.in_channels { return Err(invalid(format!("Conv2d expects [batch, {}, height, width], got {:?}",self.in_channels,input.shape()))); }
        activate_tensor(&input.conv2d(&self.weights, Some(&self.bias), self.stride, self.padding)?,self.activation)
    }

    /// Set the weight and bias([w,b])
    pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape() { return Err(invalid("Conv2d param shape is diff")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("Conv2d parameters aren't on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the weigth and bias
    pub fn set_params(&mut self, weight:Tensor<T>,bias:Tensor<T>) -> Result<()> {
        if weight.shape() != self.weights.shape() || bias.shape() != self.bias.shape() { return Err(invalid("Conv2d param shape is diff")); }
        weight.same_device(&bias)?;
        if weight.device() != self.weights.device() { return Err(invalid("Conv2d parameters aren't on same device as the layer")); }
        self.weights = weight.clone();
        self.bias = bias.clone();
        Ok(())
    }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// Move to the specified device
    pub fn to_device(&mut self,dev:Device) -> Result<()>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Chaining with a specific stride
    pub fn with_stride(mut self,stride: (usize, usize)) -> Self{
        self.stride = stride;
        self 
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }
}

/// 1D convolution
/// Input & Output:[batch, channels, length]
/// weight:[out, in, kernel]
#[derive(Clone,Debug)]
pub struct Conv1d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type Conv1D<T> = Conv1d<T>;

impl<T: Float> Conv1d<T> {

    /// Create a new Conv1D layer
    pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel_size == 0 || stride == 0 { return Err(invalid("Conv1d channels, kernel, and stride must be positive")); }
        validate_activation(activation)?;
        let weights = initialize(&[out_channels, in_channels, kernel_size],in_channels * kernel_size,out_channels * kernel_size,initializer,rng)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel_size,stride,padding,weights,bias,activation})
    }

    /// Forward pass
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_conv1d_input(input, self.in_channels)?;
        let x = input.unsqueeze(2)?;
        let w = self.weights.reshape(&[self.out_channels as isize,self.in_channels as isize,1,self.kernel_size as isize])?;
        let b = self.bias.reshape(&[1, self.out_channels as isize, 1, 1])?;
        activate_tensor(&x.conv2d(&w, Some(&b), (1, self.stride), (0, self.padding))?.squeeze(2)?,self.activation)
    }

    /// Set the params([w,b])
    pub fn set_parameters(&mut self, params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape(){ return Err(invalid("Conv1d parameter shape mismatch")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("Conv1d params should be on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the params
    pub fn set_params(&mut self, weight:Tensor<T>,bias: Tensor<T>) -> Result<()> {
        if weight.shape() != self.weights.shape() || bias.shape() != self.bias.shape(){ return Err(invalid("Conv1d parameter shape mismatch")); }
        weight.same_device(&bias)?;
        if weight.device() != self.weights.device() { return Err(invalid("Conv1d params should be on same device as the layer")); }
        self.weights = weight.clone();
        self.bias = bias.clone();
        Ok(())
    }

    /// Chaining with specific stride
    pub fn with_stride(mut self,stride: usize) -> Self{
        self.stride = stride;
        self
    }

    /// Move to specific device
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize{ self.out_channels * (self.in_channels * self.kernel_size + 1) }

}

/// 2D Max pooling
#[derive(Clone, Copy, Debug)]
pub struct MaxPool2d {
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
}
pub type MaxPool2D = MaxPool2d;

impl MaxPool2d {

    /// Create a new Maxpool2D
    pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<Self> {
        validate_pool(kernel, stride)?;
        Ok(Self {kernel,stride,padding})
    }

    /// Chaining op with a specific kernel
    pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{
        self.kernel = kernel;
        self
    }

    /// Chaining op with a specific stride
    pub fn with_stride(mut self,stride: (usize, usize)) -> Self{
        self.stride = stride;
        self
    }
    

    /// Chaining op with a specific padding 
    pub fn with_padding(mut self,padding: (usize, usize)) -> Self{
        self.padding = padding;
        self
    }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel) = kernel{
            if kernel.0 != 0 && kernel.1 != 0 {self.kernel = kernel;}
        }

        if let Some(stride) = stride{
            if stride.0 != 0 && stride.1 != 0 {self.stride = stride;}
        }

    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

/// Avg Pooling
#[derive(Clone, Copy, Debug)]
pub struct AvgPool2d {
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
    pub count_pad: bool,
}
pub type AvgPool2D = AvgPool2d;

impl AvgPool2d {
    /// Create a new Avgpool2D layer
    pub fn new(kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<Self> {
        validate_pool(kernel, stride)?;
        Ok(Self {kernel,stride,padding,count_pad})
    }

    /// Chaining op with a specific kernel 
    pub fn with_kernel(mut self,kernel: (usize, usize)) -> Self{
        self.kernel = kernel;
        self
    }

    /// Chaining op with a specific stride 
    pub fn with_stride(mut self,stride: (usize, usize)) -> Self{
        self.stride = stride;
        self
    }
    
    /// Chaining op with a specific padding 
    pub fn with_padding(mut self,padding: (usize, usize)) -> Self{
        self.padding = padding;
        self
    }

    /// Chaining op with count_pad set to true 
    pub fn with_pad_count(mut self) -> Self{
        self.count_pad = true;
        self
    }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<(usize, usize)>, stride: Option<(usize, usize)>,padding: Option<(usize, usize)>,count_pad:Option<bool>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel) = kernel{
            if kernel.0 != 0 && kernel.1 != 0 {self.kernel = kernel;}
        }

        if let Some(stride) = stride{
            if stride.0 != 0 && stride.1 != 0 {self.stride = stride;}
        }

        if let Some(count_pad) = count_pad{
            self.count_pad = count_pad;
        }

    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}


/// 1D max pool
#[derive(Clone, Copy, Debug)]
pub struct MaxPool1d {
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
}
pub type MaxPool1D = MaxPool1d;

impl MaxPool1d {

    /// Create a new Maxpool1D layer
    pub fn new(kernel_size: usize, stride: usize, padding: usize) -> Result<Self> {
        validate_pool((1, kernel_size), (1, stride))?;
        Ok(Self {kernel_size,stride,padding})
    }

    /// Chaining op with a specific kernel 
    pub fn with_kernel(mut self,kernel: usize) -> Self{
        self.kernel_size = kernel;
        self
    }

    /// Chaining op with a specific stride 
    pub fn with_stride(mut self,stride: usize) -> Self{
        self.stride = stride;
        self
    }
    
    /// Chaining op with a specific padding 
    pub fn with_padding(mut self,padding: usize) -> Self{
        self.padding = padding;
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel_size) = kernel{
            if kernel_size != 0 {self.kernel_size = kernel_size;}
        }

        if let Some(stride) = stride{
            if stride != 0 {self.stride = stride;}
        }

    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AvgPool1d {
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
    pub count_pad: bool,
}
pub type AvgPool1D = AvgPool1d; 

impl AvgPool1d {
    /// Create a new Avgpool1D layer
    pub fn new(kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<Self> {
        validate_pool((1, kernel_size), (1, stride))?;
        Ok(Self {kernel_size,stride,padding,count_pad})
    }

    /// Chaining op with a specific kernel 
    pub fn with_kernel(mut self,kernel: usize) -> Self{
        self.kernel_size = kernel;
        self
    }

    /// Chaining op with a specific stride 
    pub fn with_stride(mut self,stride: usize) -> Self{
        self.stride = stride;
        self
    }
    
    /// Chaining op with a specific padding
    pub fn with_padding(mut self,padding: usize) -> Self{
        self.padding = padding;
        self
    }

    /// Chaining op with count_pad set to true 
    pub fn with_pad_count(mut self) -> Self{
        self.count_pad = true;
        self
    }

    /// Set the params
    pub fn set_params(&mut self,kernel: Option<usize>, stride: Option<usize>,padding: Option<usize>,pad_count: Option<bool>){
        if let Some(padding) = padding{
            self.padding = padding;
        }

        if let Some(kernel_size) = kernel{
            if kernel_size != 0 {self.kernel_size = kernel_size;}
        }

        if let Some(stride) = stride{
            if stride != 0 {self.stride = stride;}
        }

        if let Some(pad_count) = pad_count{
            self.count_pad = pad_count;
        }

    }

    /// No of trainable params 
    pub fn param_count(&self) -> usize { 0 }
}



#[derive(Clone,Debug)]
pub struct ConvTranspose2d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel: (usize, usize),
    pub stride: (usize, usize),
    pub padding: (usize, usize),
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type ConvTranspose2D<T> = ConvTranspose2d<T>;

impl<T: Float> ConvTranspose2d<T> {

    /// Create a new ConvTranspose2d layer
    pub fn new(in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 { return Err(invalid("ConvTranspose2d channels, kernel, and strides must be positive")); }
        validate_activation(activation)?;
        let fan_in = out_channels * kernel.0 * kernel.1;
        let fan_out = in_channels * kernel.0 * kernel.1;
        let weights = initialize(&[in_channels, out_channels, kernel.0, kernel.1],fan_in,fan_out,initializer,rng)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel,stride,padding,weights,bias,activation})
    }

    /// Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {
        if input.ndim() != 4 || input.shape()[1] != self.in_channels { return Err(invalid(format!("ConvTranspose2d expects [batch, {}, height, width], got {:?}",self.in_channels,input.shape()))); }
        let output = input.conv_transpose2d(&self.weights,self.stride,self.padding)?;
        activate_tensor(&output.add(&self.bias)?,self.activation)
    }

    /// Set the params [weight,bias]
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape() { return Err(invalid("ConvTranspose2d parameter shape mismatch")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("ConvTranspose2d parameters aren't on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the params
    pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }

    /// Move layer to dev
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op for move to dev
    pub fn with_device(mut self,dev: Device) -> Result<Self> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Chaining op for with stride
    pub fn with_stride(mut self,stride: (usize,usize)) -> Self { self.stride = stride; self }

    /// Sets a symetrical stride
    pub fn sym_stride(&mut self,stride:usize) {
        self.stride = (stride,stride);
    }

    /// Sets a symetrical kernel 
    pub fn sym_kernel(&mut self,kernel:usize) {
        self.kernel = (kernel,kernel);
    }

    /// Sets a symetrical padding 
    pub fn sym_pad(&mut self,padding:usize) {
        self.padding = (padding,padding);
    }

    /// Chaining op with a symetrical stride
    pub fn with_sym_stride(mut self,stride:usize) -> Self{
        self.stride = (stride,stride);
        self
    }

    /// Chaining op with a symetrical kernel 
    pub fn with_sym_kernel(mut self,kernel:usize) -> Self{
        self.kernel = (kernel,kernel);
        self
    }

    /// Chaining op with a symetrical padding 
    pub fn with_sym_pad(mut self,padding:usize) -> Self{
        self.padding = (padding,padding);
        self
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel.0 * self.kernel.1 + 1) }
}

#[derive(Clone,Debug)]
pub struct ConvTranspose1d<T: Float> {
    pub in_channels: usize,
    pub out_channels: usize,
    pub kernel_size: usize,
    pub stride: usize,
    pub padding: usize,
    pub weights: Tensor<T>,
    pub bias: Tensor<T>,
    pub activation: Activation,
}
pub type ConvTranspose1D<T> = ConvTranspose1d<T>;

impl<T: Float> ConvTranspose1d<T> {

    /// Create a new ConvTranspose1d layer
    pub fn new(in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if in_channels == 0 || out_channels == 0 || kernel_size == 0 || stride == 0 { return Err(invalid("ConvTranspose1d channels, kernel, and stride must be positive")); }
        validate_activation(activation)?;
        let weights = initialize(&[in_channels, out_channels, kernel_size],out_channels * kernel_size,in_channels * kernel_size,initializer,rng)?.to_device(device)?;
        let bias = Tensor::zeros(&[1, out_channels, 1]).to_device(device)?;
        Ok(Self {in_channels,out_channels,kernel_size,stride,padding,weights,bias,activation})
    }

    ///  Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_conv1d_input(input,self.in_channels)?;
        let x = input.unsqueeze(2)?;
        let weights = self.weights.unsqueeze(2)?;
        let output = x.conv_transpose2d(&weights,(1,self.stride),(0,self.padding))?.squeeze(2)?;
        activate_tensor(&output.add(&self.bias)?,self.activation)
    }

    /// Set the params[weight,bias]
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 2 || params[0].shape() != self.weights.shape() || params[1].shape() != self.bias.shape() { return Err(invalid("ConvTranspose1d parameter shape mismatch")); }
        params[0].same_device(&params[1])?;
        if params[0].device() != self.weights.device() { return Err(invalid("ConvTranspose1d parameters aren't on same device as the layer")); }
        self.weights = params[0].clone();
        self.bias = params[1].clone();
        Ok(())
    }

    /// Set the params
    pub fn set_params(&mut self,weight: Tensor<T>,bias: Tensor<T>) -> Result<()> { self.set_parameters(&[weight,bias]) }

    /// Move to the dev
    pub fn to_device(&mut self,dev: Device) -> Result<()> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(())
    }

    /// Chaining op for move to dev
    pub fn with_device(mut self,dev: Device) -> Result<Self> {
        self.weights = self.weights.to_device(dev)?;
        self.bias = self.bias.to_device(dev)?;
        Ok(self)
    }

    /// Chaining op for with stride
    pub fn with_stride(mut self,stride: usize) -> Self { self.stride = stride; self }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.out_channels * (self.in_channels * self.kernel_size + 1) }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveMaxPool1d { 
    pub output_size: usize 
}
pub type AdaptiveMaxPool1D = AdaptiveMaxPool1d;

impl AdaptiveMaxPool1d {

    /// Creates a new AdaptiveMaxPool1d layer
    pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveAvgPool1d { 
    pub output_size: usize 
}
pub type AdaptiveAvgPool1D = AdaptiveAvgPool1d;

impl AdaptiveAvgPool1d {

    /// Creates a new AdaptiveAvgPool1d layer
    pub fn new(output_size: usize) -> Result<Self> { if output_size == 0 { return Err(invalid("Adaptive pool output size must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveMaxPool2d {
    pub output_size: (usize, usize) 
}
pub type AdaptiveMaxPool2D = AdaptiveMaxPool2d;

impl AdaptiveMaxPool2d {

    /// Creates a new AdaptiveMaxPool2d layer
    pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

#[derive(Clone, Copy, Debug)]
pub struct AdaptiveAvgPool2d { pub output_size: (usize, usize) }
pub type AdaptiveAvgPool2D = AdaptiveAvgPool2d;
impl AdaptiveAvgPool2d {

    /// Creates a new AdaptiveAvgPool2d layer
    pub fn new(output_size: (usize, usize)) -> Result<Self> { if output_size.0 == 0 || output_size.1 == 0 { return Err(invalid("Adaptive pool output dimensions must be positive")); } Ok(Self {output_size}) }

    /// No of trainable params
    pub fn param_count(&self) -> usize { 0 }
}

pub fn validate_pool(kernel: (usize, usize), stride: (usize, usize)) -> Result<()> { if kernel.0 == 0 || kernel.1 == 0 || stride.0 == 0 || stride.1 == 0 {Err(invalid("Pooling kernel and stride dims must be positive"))} else {Ok(())} }
pub fn validate_conv1d_input<T: Float>(input: &Tensor<T>, channels: usize) -> Result<()> { if input.ndim() != 3 || input.shape()[1] != channels { return Err(invalid(format!("Conv1d expected [batch, {channels}, len], got {:?}",input.shape()))); } else {Ok(())} }
```

### `src/layers/mod.rs`

- 206 bytes; 13 lines; SHA-256 `97146a7a8aac54f8b5a3d664b18ad5b2656b081df1897af8aa4980a66c963239`.

```rust
pub mod basic;
pub mod cnn;
pub mod rnn;
pub mod spec;
pub mod attention;
pub mod positional;

pub use basic::*;
pub use cnn::*;
pub use rnn::*;
pub use spec::*;
pub use attention::*;
pub use positional::*;
```

### `src/layers/positional.rs`

- 6,003 bytes; 133 lines; SHA-256 `ff652bc1b5e00141af8de99c05691262c1c95aae5b3f28ac41c706d8c96f0f0a`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::device::Device::Device;
use crate::{Result, common::invalid};

/// SinosidualPositionalEmbeddings
/// Input: [batch, sequence, features]
#[derive(Clone, Copy, Debug, Default)]
pub struct SinusoidalPositionalEncoding;
pub type PositionalEncoding = SinusoidalPositionalEncoding;
pub type PosEncoder = SinusoidalPositionalEncoding;
pub type SinePosEncoder = SinusoidalPositionalEncoding;

impl SinusoidalPositionalEncoding {
    pub fn new() -> Self { Self }

    pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        if input.ndim() != 3 || input.shape().iter().any(|&dim| dim == 0) { return Err(invalid("SinusoidalPositionalEncoding expects inputs of shape [batch, idx, features]")); }
        let (idx, embed_dim) = (input.shape()[1], input.shape()[2]);
        let positions = Self::encode::<T>(idx, embed_dim, input.device())?;
        input.add(&positions).map_err(Into::into)
    }

    pub fn encode<T: Float>(seq_len: usize, embed_dim: usize, device: Device) -> Result<Tensor<T>> {
        if seq_len == 0 || embed_dim == 0 { return Err(invalid("SinosidualPositionalEncoding seq_len and embed dims must be non zero")); }
        let mut ret = Vec::with_capacity(seq_len * embed_dim);
        for pos in 0..seq_len {
            for dim in 0..embed_dim {
                let pair = dim / 2;
                let angle = pos as f64 / 10000_f64.powf((2 * pair) as f64 / embed_dim as f64);
                let v = if dim & 1 == 0 { angle.sin() } else { angle.cos() };
                ret.push(T::from_f64(v));
            }
        }
        Tensor::from_vec(ret, &[1, seq_len, embed_dim])?.to_device(device).map_err(Into::into)
    }

    pub fn param_count(&self) -> usize { 0 }
}


/// Rotary positional encoding
/// Input: [batch, sequence, features]
#[derive(Clone, Copy, Debug)]
pub struct RotaryPositionalEncoding {
    pub base: f64,
}

pub type RotaryEncoding = RotaryPositionalEncoding;
pub type RotEncoder = RotaryPositionalEncoding;
pub type Rope = RotaryPositionalEncoding;
pub type RoPE = RotaryPositionalEncoding;

impl RotaryPositionalEncoding {
    pub fn new() -> Self { Self { base: 10_000.0 } }

    pub fn new_with_base(base: f64) -> Result<Self> {
        if !base.is_finite() || base <= 0.0 { return Err(invalid("RotaryPositionalEncoding base must be finite and positive")); }
        Ok(Self { base })
    }

    pub fn forward<T: Float>(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        validate_rope_input(input.shape())?;
        let idx = input.shape()[1];
        let embed_dim = input.shape()[2];
        let factors = Self::encode_with_base(idx, embed_dim, self.base, input.device())?;
        rotate(input, &factors, false).map_err(Into::into)
    }

    pub fn encode<T: Float>(seq_len: usize,embed_dim: usize,device: Device) -> Result<Tensor<T>> {Self::encode_with_base(seq_len, embed_dim, 10_000.0, device)}

    pub fn encode_with_base<T: Float>(seq_len: usize,embed_dim: usize,base: f64,device: Device) -> Result<Tensor<T>> {
        if seq_len == 0 || embed_dim == 0 || embed_dim % 2 != 0 { return Err(invalid("RotaryPositionalEncoding requires positive seq_len and an even embed_dim")); }
        if !base.is_finite() || base <= 0.0 { return Err(invalid("RotaryPositionalEncoding base has be finite and positive")); }
        let half_dim = embed_dim / 2;
        let mut vals = Vec::with_capacity(seq_len * embed_dim);
        for pos in 0..seq_len {
            let mut cos_values = Vec::with_capacity(half_dim);
            let mut sin_values = Vec::with_capacity(half_dim);
            for i in 0..half_dim {
                let exponent = (2 * i) as f64 / embed_dim as f64;
                let angle = pos as f64 / base.powf(exponent);
                cos_values.push(T::from_f64(angle.cos()));
                sin_values.push(T::from_f64(angle.sin()));
            }
            vals.extend(cos_values);
            vals.extend(sin_values);
        }
        Tensor::from_vec(vals, &[1, seq_len, embed_dim])?.to_device(device).map_err(Into::into)
    }

    pub fn forward_graph<T: Float>(&self,input: &Tensors::autograd::Comp<T>) -> Result<Tensors::autograd::Comp<T>> {
        validate_rope_input(&input.shape())?;
        let idx = input.shape()[1];
        let embed_dim = input.shape()[2];
        let factors = Self::encode_with_base(idx,embed_dim,self.base,input.data().device())?;
        let out = rotate(&input.data(), &factors, false)?;
        Ok(Tensors::autograd::Comp::from_op(out,vec![input.clone()],move |grad| Ok(vec![Some(rotate(grad, &factors, true)?)])))
    }

    pub fn param_count(&self) -> usize { 0 }
}

impl Default for RotaryPositionalEncoding { fn default() -> Self { Self::new() }}

fn validate_rope_input(shape: &[usize]) -> Result<()> {
    if shape.len() != 3 || shape.iter().any(|&dim| dim == 0) || shape[2] % 2 != 0 { return Err(invalid("RotaryPositionalEncoding expects non empty input of shape [batch, sequence, even_features]")); }
    Ok(())
}

/// Rotate paired halves
/// The inverse flag is fo transpose
fn rotate<T: Float>(input: &Tensor<T>,factors: &Tensor<T>,inverse: bool) -> Tensors::error::Result<Tensor<T>> {
    input.same_device(factors)?;
    let (batch, idx, dim) = (input.shape()[0], input.shape()[1], input.shape()[2]);
    let half_dim = dim / 2;
    let vals = input.to_vec()?;
    let factors = factors.to_vec()?;
    let mut ret = vec![T::zero(); vals.len()];
    for b in 0..batch {
        for pos in 0..idx {
            for i in 0..half_dim {
                let a = (b * idx + pos) * dim + i;
                let b = a + half_dim;
                let cos = factors[pos*dim + i];
                let mut sin = factors[pos*dim + half_dim + i];
                if inverse { sin = -sin;}
                ret[a] = vals[a] * cos - vals[b]*sin;
                ret[b] = vals[a]* sin + vals[b] * cos;
            }
        }
    }
    Tensor::from_vec(ret, &[batch, idx, dim])?.to_device(input.device())
}
```

### `src/layers/rnn.rs`

- 9,752 bytes; 184 lines; SHA-256 `3ac5ce9e93c3588789538f783f4b292337c0ee3868551e9f75fd902ccd0c2a27`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Initializer, Result, common::invalid, layer::initialize};

/// LSTM layer 
/// Input: [batch, time, features]
#[derive(Clone,Debug)]
pub struct Lstm<T: Float> {
    pub input_sz: usize,
    pub hidden_sz: usize,
    pub w_ih: Tensor<T>, // Input to hidden w  // STores the weigth matrix for each of the 4 gates
    pub w_hh: Tensor<T>, // Hidden to hidden w 
    pub b_ih: Tensor<T>, // STores the bias matrix for each of the 4 gates
    pub b_hh: Tensor<T>, // Hidden ot hidden b 
}
pub type LSTM<T> = Lstm<T>;

impl<T: Float> Lstm<T> {

    /// Create a new Lstm
    pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if input_sz == 0 || hidden_sz == 0 { return Err(invalid("LSTM input and hidden sizes must be non zero")); }
        let w_ih = initialize(&[input_sz, hidden_sz * 4],input_sz,hidden_sz * 4,initializer,rng)?.to_device(device)?;
        let w_hh = initialize(&[hidden_sz, hidden_sz * 4],hidden_sz,hidden_sz * 4,initializer,rng)?.to_device(device)?;
        let b_ih = Tensor::zeros(&[1, hidden_sz * 4]).to_device(device)?;
        let b_hh = Tensor::zeros(&[1, hidden_sz * 4]).to_device(device)?;
        Ok(Self {input_sz,hidden_sz,w_ih,w_hh,b_ih,b_hh})
    }

    /// Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }

    /// Internal use comp graph building
    // z = (x_t * w_ih) + b_ih + (h_t * w_hh) + b_hh
    // (z_i, z_f, z_g, z_o) = split(z,4)
    // ig = sigmoid(z_i)   // input gate
    // fg = sigmoid(z_f)   // forget gate
    // cg = tanh(z_g)      // cell gate
    // og = sigmoid(z_o)   // output gate
    // c_(t+1) = fg * c_t + ig * cg 
    // h_(t+1) = og * tanh(c_(t+1)) 
    pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {
        if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != self.input_sz { return Err(invalid(format!("LSTM expects [batch, positive time, {}], got {:?}",self.input_sz,input.shape()))); }
        input.data().same_device(&self.w_ih)?;
        let w_ih = Comp::leaf(self.w_ih.clone());
        let w_hh = Comp::leaf(self.w_hh.clone());
        let b_ih = Comp::leaf(self.b_ih.clone());
        let b_hh = Comp::leaf(self.b_hh.clone());
        let batch = input.shape()[0];

        let mut hidden = Comp::constant(Tensor::zeros(&[batch,self.hidden_sz]).to_device(self.w_ih.device())?);
        let mut cell = Comp::constant(Tensor::zeros(&[batch,self.hidden_sz]).to_device(self.w_ih.device())?);
        let mut outputs = Vec::with_capacity(input.shape()[1]);
        for step in input.split(1,1)? {
            let x = step.squeeze(1)?;
            let g = x.matmul(&w_ih)?.add(&b_ih)?.add(&hidden.matmul(&w_hh)?)?.add(&b_hh)?;
            let mut gates = g.split(1,self.hidden_sz)?.into_iter(); // since g is [batch_size, 4 * hidden_state] and each gate uses [batch.hidden_state]
            let ig = gates.next().ok_or_else(|| invalid("LSTM input gate missing"))?.sigmoid()?;
            let fg = gates.next().ok_or_else(|| invalid("LSTM forget gate missing"))?.sigmoid()?;
            let cg = gates.next().ok_or_else(|| invalid("LSTM cell gate missing"))?.tanh()?;
            let og = gates.next().ok_or_else(|| invalid("LSTM output gate missing"))?.sigmoid()?;
            cell = fg.mul(&cell)?.add(&ig.mul(&cg)?)?;
            hidden = og.mul(&cell.tanh()?)?;
            outputs.push(hidden.unsqueeze(1)?);
        }
        let outputs = outputs.iter().collect::<Vec<_>>();
        Ok((Comp::cat(&outputs,1)?,vec![w_ih,w_hh,b_ih,b_hh]))
    }

    /// Set params
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 4 || params[0].shape() != self.w_ih.shape() || params[1].shape() != self.w_hh.shape() || params[2].shape() != self.b_ih.shape() || params[3].shape() != self.b_hh.shape() { return Err(invalid("LSTM parameter shape mismatch")); }
        for param in params { param.same_device(&self.w_ih)?; }
        if params.iter().any(|param| param.device() != self.w_ih.device()) { return Err(invalid("LSTM parameters must be on the layer device")); }
        self.w_ih = params[0].clone();
        self.w_hh = params[1].clone(); 
        self.b_ih = params[2].clone(); 
        self.b_hh = params[3].clone();
        Ok(())
    }

    /// Move layer to dev
    pub fn to_device(&mut self,device: Device) -> Result<()> {
        self.w_ih = self.w_ih.to_device(device)?; 
        self.w_hh = self.w_hh.to_device(device)?;
        self.b_ih = self.b_ih.to_device(device)?; 
        self.b_hh = self.b_hh.to_device(device)?;
        Ok(())
    }

    /// No of trainable params
    pub fn param_count(&self) -> usize { self.hidden_sz * 4 * (self.input_sz + self.hidden_sz + 2) }
}

/// GRU layer
/// Input: [batch, time, features]
#[derive(Clone,Debug)]
pub struct Gru<T: Float> {
    pub input_sz: usize,
    pub hidden_sz: usize,
    pub w_ih: Tensor<T>,
    pub w_hh: Tensor<T>,
    pub b_ih: Tensor<T>,
    pub b_hh: Tensor<T>,
}
pub type GRU<T> = Gru<T>;

impl<T: Float> Gru<T> {

    /// Create a new GRU
    pub fn new(input_sz: usize,hidden_sz: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if input_sz == 0 || hidden_sz == 0 { return Err(invalid("GRU input and hidden sizes must be positive")); }
        let w_ih = initialize(&[input_sz, hidden_sz * 3],input_sz,hidden_sz * 3,initializer,rng)?.to_device(device)?;
        let w_hh = initialize(&[hidden_sz, hidden_sz * 3],hidden_sz,hidden_sz * 3,initializer,rng)?.to_device(device)?;
        let b_ih = Tensor::zeros(&[1, hidden_sz * 3]).to_device(device)?;
        let b_hh = Tensor::zeros(&[1, hidden_sz * 3]).to_device(device)?;
        Ok(Self {input_sz,hidden_sz,w_ih,w_hh,b_ih,b_hh})
    }

    /// Fwd pass
    pub fn forward(&self,input: &Tensor<T>) -> Result<Tensor<T>> { Ok(self.forward_graph(&Comp::constant(input.clone()))?.0.data()) }

    /// Internal use comp graph building
    /// z_ih = (x_t * w_ih) + b_ih
    /// z_hh = (h_t * w_hh) + b_hh
    /// (x_r, x_z, x_n) = split(z_ih, 3)
    /// (h_r, h_z, h_n) = split(z_hh, 3)
    /// rg = sigmoid(x_r + h_r)       // reset gate
    /// ug = sigmoid(x_z + h_z)       // update gate
    /// cg = tanh(x_n + rg * h_n)     // Cand hidden state
    /// h_(t+1) = (1 - ug) * cg + ug * h_t 
    pub fn forward_graph(&self,input: &Comp<T>) -> Result<(Comp<T>,Vec<Comp<T>>)> {
        if input.ndim() != 3 || input.shape()[1] == 0 || input.shape()[2] != self.input_sz { return Err(invalid(format!("GRU expects [batch, positive time, {}], got {:?}",self.input_sz,input.shape()))); }
        input.data().same_device(&self.w_ih)?;
        let w_ih = Comp::leaf(self.w_ih.clone());
        let w_hh = Comp::leaf(self.w_hh.clone());
        let b_ih = Comp::leaf(self.b_ih.clone());
        let b_hh = Comp::leaf(self.b_hh.clone());
        let batch = input.shape()[0];
        let mut hidden = Comp::constant(Tensor::zeros(&[batch,self.hidden_sz]).to_device(self.w_ih.device())?);
        let mut outputs = Vec::with_capacity(input.shape()[1]);
        for step in input.split(1,1)? {
            let x = step.squeeze(1)?;
            let input_gates = x.matmul(&w_ih)?.add(&b_ih)?;
            let hidden_gates = hidden.matmul(&w_hh)?.add(&b_hh)?;
            let mut input_gates = input_gates.split(1,self.hidden_sz)?.into_iter();
            let mut hidden_gates = hidden_gates.split(1,self.hidden_sz)?.into_iter();
            let rg = input_gates.next().ok_or_else(|| invalid("GRU reset gate missing"))?.add(&hidden_gates.next().ok_or_else(|| invalid("GRU reset gate missing"))?)?.sigmoid()?;
            let ug = input_gates.next().ok_or_else(|| invalid("GRU update gate missing"))?.add(&hidden_gates.next().ok_or_else(|| invalid("GRU update gate missing"))?)?.sigmoid()?;
            let cg = input_gates.next().ok_or_else(|| invalid("GRU candidate gate missing"))?;
            let cg_input = hidden_gates.next().ok_or_else(|| invalid("GRU candidate gate missing"))?;
            let candidate = cg_input.add(&rg.mul(&cg)?)?.tanh()?;
            hidden = ug.mul(&hidden)?.add(&ug.mul_scalar(-T::one())?.add_scalar(T::one())?.mul(&candidate)?)?;
            outputs.push(hidden.unsqueeze(1)?);
        }
        let outputs = outputs.iter().collect::<Vec<_>>();
        Ok((Comp::cat(&outputs,1)?,vec![w_ih,w_hh,b_ih,b_hh]))
    }

    /// Set params
    pub fn set_parameters(&mut self,params: &[Tensor<T>]) -> Result<()> {
        if params.len() != 4 || params[0].shape() != self.w_ih.shape() || params[1].shape() != self.w_hh.shape() || params[2].shape() != self.b_ih.shape() || params[3].shape() != self.b_hh.shape() { return Err(invalid("GRU parameter shape mismatch")); }
        for param in params { param.same_device(&self.w_ih)?; }
        if params.iter().any(|param| param.device() != self.w_ih.device()) { return Err(invalid("GRU parameters must be on the layer device")); }
        self.w_ih = params[0].clone(); 
        self.w_hh = params[1].clone(); 
        self.b_ih = params[2].clone(); 
        self.b_hh = params[3].clone();
        Ok(())
    }

    /// Move layer to dev
    pub fn to_device(&mut self,device: Device) -> Result<()> {
        self.w_ih = self.w_ih.to_device(device)?; 
        self.w_hh = self.w_hh.to_device(device)?;
        self.b_ih = self.b_ih.to_device(device)?; 
        self.b_hh = self.b_hh.to_device(device)?;
        Ok(())
    }

    /// Total no of params
    pub fn param_count(&self) -> usize { self.hidden_sz * 3 * (self.input_sz + self.hidden_sz + 2) }
}
```

### `src/layers/spec.rs`

- 2,186 bytes; 55 lines; SHA-256 `f50e1919547e0bf5ee05116e7929342b266842021108a68ba397a5c07af492b5`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};

use crate::{Initializer, Result, common::invalid, layer::initialize};

/// Vocab lookup table. 
/// Input(Token Id) -> Output(Embedding)
#[derive(Clone)]
pub struct TokenEmbedding<T: Float> {
    pub vocab_sz: usize,
    pub embed_dim: usize,
    pub weights: Tensor<T>,
}
pub type TokenEmbed<T> = TokenEmbedding<T>;
pub type TokenEmbedder<T> = TokenEmbedding<T>;

impl<T: Float> TokenEmbedding<T> {

    /// Create a new Tokenembedding layer
    pub fn new(vocab_sz: usize,embed_dim: usize,initializer: Initializer,rng: &mut Rng,device: Device) -> Result<Self> {
        if vocab_sz == 0 || embed_dim == 0 { return Err(invalid("Embedding vocab and dims must be positive")); }
        let weights = initialize(&[vocab_sz, embed_dim],embed_dim,embed_dim,initializer,rng)?.to_device(device)?;
        Ok(Self {vocab_sz,embed_dim,weights})
    }

    /// Fwd pass
    pub fn forward(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {
        if token_ids.device() != self.weights.device() { return Err(invalid("Token and embeddings are on diff devices ")); }
        let ids = validate_token_indices(token_ids, self.vocab_sz)?;
        let mut shape: Vec<isize> = token_ids.shape().iter().map(|&d| d as isize).collect();
        shape.push(self.embed_dim as isize);
        self.weights.index_select(0, &ids)?.reshape(&shape).map_err(Into::into)
    }

    /// Move layer to dev 
    pub fn to_device(&mut self,dev: Device) -> Result<()>{
        self.weights = self.weights.to_device(dev)?;
        Ok(())
    }

    /// Chaining op with specific device 
    pub fn with_device(mut self,dev: Device) -> Result<Self>{
        self.weights = self.weights.to_device(dev)?;
        Ok(self)
    }

}

pub fn validate_token_indices(token_ids: &Tensor<i32>, vocab_sz: usize) -> Result<Vec<usize>> {
    let raw = token_ids.to_vec()?;
    if let Some(&bad) = raw.iter().find(|&&id| id < 0 || id as u128 >= vocab_sz as u128){
        return Err(invalid(format!("Token ID {bad} is outside vocab range [0,{vocab_sz})"))); 
    }
    Ok(raw.into_iter().map(|id| id as usize).collect())
}
```

### `src/lib.rs`

- 384 bytes; 15 lines; SHA-256 `894a8598809ea7e969e68976b8feeb1de5668e2db09c8da372d0022efe801421`.

```rust
pub mod layers;
pub mod common;
pub mod layer;
pub mod loss;
pub mod nn;
pub mod optim;
pub use common::{Activation, EpochMetrics, FitOptions, Initializer, Loss, Result};
pub use layers::basic::*;
pub use layers::cnn::*;
pub use layers::rnn::*;
pub use layers::positional::*;
pub use nn::{NeuralNetwork, Sequential};
pub use optim::{LrSched, LrScheduler, Optimizer, OptimizerKind};


```

### `src/loss.rs`

- 7,022 bytes; 121 lines; SHA-256 `f95a56270d0b3e814acc2c01da841d5a69db69f60a017dbb63adb7b07057f99a`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use crate::common::{Loss, Result, invalid};
use Metrics::metrics::Loss as MetricLoss;

pub fn loss_comp<T: Float>(prediction: &Comp<T>,target: &Tensor<T>,loss: Loss) -> Result<Comp<T>> {
    if prediction.shape() != target.shape() { return Err(invalid(format!("Loss target shape {:?} not match predict shape {:?}",target.shape(),prediction.shape()))); }
    if prediction.numel() == 0 { return Err(invalid("Tesnor is empty,cant calc loss")); }
    prediction.data().same_device(target)?;
    let zero = Comp::constant(prediction.data().zeros_like());
    let value = match loss {
        // mean((x - x_)^2)
        Loss::MeanSquaredError => prediction.sub(&Comp::constant(target.clone()))?.square()?.mean_all()?,
        // mean(|x - x_|)
        Loss::MeanAbsoluteError => prediction.sub(&Comp::constant(target.clone()))?.abs()?.mean_all()?,
        // mean(-((x_ * ln(x) + (1 - x_) * ln(1 - x))))
        Loss::BinaryCrossEntropy => {
            validate_unit_interval(target, "Binary cross entropy targets")?;
            let p = prediction.clamp(T::from_f64(1e-7), T::one() - T::from_f64(1e-7))?;
            let y = Comp::constant(target.clone());
            let one = Comp::constant(p.data().ones_like());
            y.mul(&p.ln()?)?.add(&one.sub(&y)?.mul(&one.sub(&p)?.ln()?)?)?.neg()?.mean_all()?
        },
        // -sum(x_* ln(x)) / N
        Loss::CategoricalCrossEntropy => {
            validate_categorical(prediction, target)?;
            let p = prediction.clamp(T::from_f64(1e-7), T::one())?;
            Comp::constant(target.clone()).mul(&p.ln()?.neg()?)?.sum_all()?.div_scalar(T::from_f64(target.shape()[0] as f64))?
        },
        Loss::BinaryCrossEntropyWithLogits => {
            validate_unit_interval(target, "Binary cross entropy targets")?;
            let y = Comp::constant(target.clone());
            let stable_softplus = prediction.maximum(&zero)?.add(&prediction.abs()?.neg()?.exp()?.add_scalar(T::one())?.ln()?)?;
            stable_softplus.sub(&prediction.mul(&y)?)?.mean_all()?
        },
        Loss::CategoricalCrossEntropyWithLogits => {
            validate_categorical(prediction, target)?;
            Comp::constant(target.clone()).mul(&prediction.log_softmax(-1)?.neg()?)?.sum_all()?.div_scalar(T::from_f64(target.shape()[0] as f64))?
        },
        Loss::Huber { delta } => {
            if !delta.is_finite() || delta <= 0.0 { return Err(invalid("Huber delta must be positive and finite")); }
            let diff = prediction.sub(&Comp::constant(target.clone()))?;
            let abs = diff.abs()?;
            let mask = abs.data().le(&Tensor::scalar(T::from_f64(delta)).to_device(abs.device())?)?;
            let quadratic = diff.square()?.mul_scalar(T::from_f64(0.5))?;
            let linear = abs.mul_scalar(T::from_f64(delta))?.sub_scalar(T::from_f64(0.5 * delta * delta))?;
            Comp::where_cond(&mask, &quadratic, &linear)?.mean_all()?
        },
        Loss::SmoothL1 => {
            let diff = prediction.sub(&Comp::constant(target.clone()))?;
            let abs = diff.abs()?;
            let mask = abs.data().le(&Tensor::scalar(T::one()).to_device(abs.device())?)?;
            let quadratic = diff.square()?.mul_scalar(T::from_f64(0.5))?;
            let linear = abs.sub_scalar(T::from_f64(0.5))?;
            Comp::where_cond(&mask, &quadratic, &linear)?.mean_all()?
        },
        Loss::KullbackLeibler => {
            if target.min_all()? < T::zero() { return Err(invalid("KL loss targets cant be negative")); }
            let eps = T::from_f64(1e-7);
            let y = Comp::constant(target.clamp(eps, T::highest())?);
            let p = prediction.clamp(eps, T::highest())?;
            y.mul(&y.div(&p)?.ln()?)?.mean_all()?
        },
        Loss::Hinge => {
            let y = Comp::constant(target.clone());
            Comp::constant(prediction.data().ones_like()).sub(&prediction.mul(&y)?)?.maximum(&zero)?.mean_all()?
        },
        Loss::PoissonNll => {
            let p = prediction.clamp(T::from_f64(1e-7), T::highest())?;
            p.sub(&Comp::constant(target.clone()).mul(&p.ln()?)?)?.mean_all()?
        }
    };
    Ok(value)
}

/// Calc loss and predict grad
pub fn loss_and_gradient<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<(Tensor<T>, Tensor<T>)> {
    let pred = Comp::leaf(prediction.clone());
    let grad = loss_comp(&pred, target, loss)?;
    let loss= grad.data();
    grad.backward()?;
    let gradient = pred.grad().ok_or_else(|| invalid("autograd did not produce a prediction gradient"))?;
    Ok((loss, gradient))
}

/// Use the Metrics lib to calculate loss
pub fn metrics_loss_value<T: Float>(prediction: &Tensor<T>,target: &Tensor<T>,loss: Loss) -> Result<T> {
    Ok(match loss {
        Loss::MeanSquaredError => MetricLoss::MSE(prediction, target)?,
        Loss::MeanAbsoluteError => MetricLoss::MAE(prediction, target)?,
        Loss::BinaryCrossEntropy => MetricLoss::BCE(prediction, target)?,
        Loss::CategoricalCrossEntropy => MetricLoss::CCE(prediction, target)?,
        Loss::Huber { delta } => MetricLoss::Huber(prediction, target, T::from_f64(delta))?,
        Loss::SmoothL1 => MetricLoss::SmoothL1(prediction, target)?,
        Loss::KullbackLeibler => {MetricLoss::KLdiv(prediction, target)? / T::from_f64(prediction.numel() as f64)}
        Loss::Hinge => MetricLoss::Hinge(prediction, target)?,
        Loss::BinaryCrossEntropyWithLogits | Loss::CategoricalCrossEntropyWithLogits | Loss::PoissonNll => {loss_comp(&Comp::constant(prediction.clone()), target, loss)?.item()?}
    })
}

fn validate_unit_interval<T: Float>(target: &Tensor<T>, name: &str) -> Result<()> {
    if target.min_all()? < T::zero() || target.max_all()? > T::one() { return Err(invalid(format!("{name} must be in [0, 1]"))); }
    Ok(())
}

fn validate_categorical<T: Float>(prediction: &Comp<T>, target: &Tensor<T>) -> Result<()> {
    if prediction.ndim() != 2 || prediction.shape()[0] == 0 { return Err(invalid("Categorical cross entropy expects [batch, classes]"));}
    if target.min_all()? < T::zero() { return Err(invalid("Categorical targets are usize ids and cant be negaytive"));}
    Ok(())
}

pub fn one_hot<T: Float>(labels: &Tensor<i32>,classes: usize,device: Utilities::device::Device::Device) -> Result<Tensor<T>> {
    if classes == 0 { return Err(invalid("One hot class count must non zero"));}
    if labels.numel() > 0 && (labels.min_all()? < 0 || labels.max_all()? >= classes as i32) { return Err(invalid("Class label is outside the label range"));}
    let count = labels.numel();
    let indices = labels.reshape(&[count as isize, 1])?;
    let base = Tensor::<T>::zeros(&[count, classes]);
    let values = Tensor::<T>::ones(&[count, 1]);
    let mut output_shape: Vec<isize> = labels.shape().iter().map(|&d| d as isize).collect();
    output_shape.push(classes as isize);
    Ok(base.scatter(1, &indices, &values)?.reshape(&output_shape)?.to_device(device)?)
}
```

### `src/main.rs`

- 208 bytes; 14 lines; SHA-256 `385555230f17eb55181975a10a4d8a5b248f279230c51f2722fc237dbf877a5c`.

```rust
use crate::helper::Helper::CLI;

mod helper;

fn main() {
    let mut clargs = CLI::new();
    clargs.Parse_Args();

    if clargs.dbg{
        println!("{clargs:?}");
    }

    println!("Hello, world!");
}
```

### `src/nn.rs`

- 55,385 bytes; 819 lines; SHA-256 `aeceb49bf4ec92a2717dc822d6e9c1b5aa36f4f2024d90755f69f0d2584aa5b5`.

```rust
use Tensors::{autograd::Comp, dtype::Float, tensor::Tensor};
use Utilities::{device::Device::Device, random::Random::Rng};
use crate::{common::{Activation, EpochMetrics, FitOptions, Initializer, Loss, Result, invalid}, layer::Layer, layers::{attention::*,basic::*,cnn::*,positional::*,rnn::*,spec::*}, loss::{loss_comp, metrics_loss_value, one_hot}, optim::{LrScheduler, Optimizer}};

/// Similar to Pytorch Sequential api
pub struct Sequential<T: Float> {
    layers: Vec<Layer<T>>,
    embedding: Option<TokenEmbedding<T>>,
    device: Device,
    rng: Rng,
}

pub type NeuralNetwork<T> = Sequential<T>;
pub type NN<T> = Sequential<T>;

impl<T: Float> Default for Sequential<T> {
    fn default() -> Self { Self::new() }
}

impl<T: Float> Sequential<T> {

    /// Make a new Sequential object 
    pub fn new() -> Self { Self::new_on(Device::Cpu) }

    /// Make a new Sequential object  on device 
    pub fn new_on(device: Device) -> Self { Self {layers: Vec::new(),embedding: None,device,rng: Rng::seed(42)} }

    /// Init using an array of Layers
    pub fn new_from(layers:&[Layer<T>],tok_emb: Option<TokenEmbedding<T>>) -> Self{
        let device = tok_emb.as_ref().map(|embedding| embedding.weights.device()).or_else(|| layers.iter().flat_map(Layer::params).next().map(|parameter| parameter.device())).unwrap_or(Device::Cpu);
        Self {layers: layers.to_vec(),embedding: tok_emb,device,rng: Rng::seed(42)}
    }

    /// Update the seed
    pub fn set_seed(&mut self, seed: u64) {self.rng = Rng::seed(seed);}

    /// Count of the total no of Layers
    pub fn layer_count(&self) -> usize {self.layers.len() + usize::from(self.embedding.is_some())}
    
    pub fn is_empty(&self) -> bool {self.layers.is_empty() && self.embedding.is_none()}

    /// Ref to the layers
    pub fn layers(&self) -> &[Layer<T>] {&self.layers}

    /// Mutable Ref to the layers
    pub fn layers_mut(&mut self) -> &mut [Layer<T>] {&mut self.layers}

    /// Ref of the embedding layer
    pub fn embedding(&self) -> Option<&TokenEmbedding<T>> {self.embedding.as_ref()}

    /// Get the current device of obj 
    pub fn device(&self) -> Device {self.device}

    /// The input size to the Sequential layers
    pub fn input_size(&self) -> Option<usize> { 
        self.layers.iter().find_map(Layer::input_size)
    }

    /// Output size of the Sequential layers:
    pub fn output_size(&self) -> Option<usize> {
        for layer in self.layers.iter().rev() {
            let layer = layer.unwrapped();
            match layer {
                Layer::Dense(x) => return Some(x.output_size()),
                Layer::Conv1d(x) => return Some(x.out_channels),
                Layer::Conv2d(x) => return Some(x.out_channels),
                Layer::ConvTranspose1d(x) => return Some(x.out_channels),
                Layer::ConvTranspose2d(x) => return Some(x.out_channels),
                Layer::GlobalAvgPool1d | Layer::GlobalMaxPool1d | Layer::GlobalAvgPool2d | Layer::GlobalMaxPool2d => {}
                Layer::LayerNorm(x) => return Some(x.features),
                Layer::RMSNorm(x) => return Some(x.features),
                Layer::BatchNorm1d(x) => return Some(x.features),
                Layer::Flatten => return None,
                Layer::Lstm(x) => return Some(x.hidden_sz),
                Layer::Gru(x) => return Some(x.hidden_sz),
                Layer::MultiHeadAttention(x) => return Some(x.embed_dim),
                Layer::Transformer(x) => return Some(x.embed_dim),
                _ => {}
            }
        }
        if self.layers.is_empty() { self.embedding.as_ref().map(|embedding| embedding.embed_dim) } else { None }
    }

    /// Total no of trainable params in the Sequential obj
    pub fn param_count(&self) -> usize { self.params().iter().map(Tensor::numel).sum()}

    /// Vce containing containing trainable params Tensors
    pub fn params(&self) -> Vec<Tensor<T>> {
        let mut parameters = self.embedding.iter().map(|embedding| embedding.weights.clone()).collect::<Vec<_>>();
        parameters.extend(self.layers.iter().flat_map(Layer::params));
        parameters
    }

    /// Set the params [embedding_params,rest of the params sequentially] 
    pub fn set_parameters(&mut self, parameters: &[Tensor<T>]) -> Result<()> {
        let expected = self.params().len();

        if parameters.len() == expected || parameters.len() == expected-1{} else if parameters.len() != expected { return Err(invalid(format!("expected {expected} parameter tensors, got {}",parameters.len()))); }
        let mut st = 0;
        if parameters.len() == expected{
            if let Some(embedding) = &mut self.embedding {
                if parameters[0].shape() != embedding.weights.shape() || parameters[0].device() != self.device{ return Err(invalid("EMbeeding param shape or device not same")); }
                embedding.weights = parameters[0].clone();
                st = 1;
            }
        }
        for layer in &mut self.layers {
            let x = layer.params().len();
            if x > 0 {
                let t = &parameters[st..st + x];
                for p in t {
                    if p.device() != self.device { return Err(invalid("model parameters must be on the model device")); }
                }
                layer.set_params(t)?;
                st += x;
            }
        }
        Ok(())
    }


    /// Attach an embedding layer before the rest of the layers
    /// Works only when embedding layer doesnt exist of the layers are empty
    pub fn emplace_embedding(&mut self,vocabulary_size: usize,embedding_dim: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        if self.embedding.is_some() || !self.layers.is_empty() { return Err(invalid("embedding must be the first and only embedding module in a sequential model")); }
        self.embedding = Some(TokenEmbedding::new(vocabulary_size,embedding_dim,initializer,rng,self.device)?);
        Ok(self)
    }

    /// Attach embedding layer but only if layers is empty     
    pub fn add_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self>{
        if !self.layers.is_empty() { return Err(invalid("embedding must be the first and only embedding module in a sequential model")); }
        self.embedding = Some(embed);
        Ok(self)
    }

    /// Attach embedding layer but will not only do so when the input size of the first layer will be equal to embed_dim
    pub fn attach_embedding(&mut self,embed: TokenEmbedding<T>) -> Result<&mut Self> {
        if embed.vocab_sz == 0 || embed.embed_dim == 0 || embed.weights.shape() != [embed.vocab_sz, embed.embed_dim] { return Err(invalid("Embedding weights must match its positive vocabulary and embedding dimensions")); }
        if let Some(expected) = self.layers.iter().find_map(Layer::input_size) {
            if expected != embed.embed_dim { return Err(invalid(format!("Embedding dimension {} does not match first layer input size {expected}", embed.embed_dim))); }
        }
        if !self.layers.is_empty() && embed.weights.device() != self.device { return Err(invalid("Embedding parameters must use the model device")); }
        if self.layers.is_empty() { self.device = embed.weights.device(); }
        self.embedding = Some(embed);
        Ok(self)
    }

    /// Adds multiple layers
    pub fn add_layers(&mut self,layers: Vec<Layer<T>>) -> Result<&mut Self>{
        for i in layers{ self.add_layer(i)?;}
        Ok(self)
    }

    /// Adds a layer to the obj
    pub fn add_layer(&mut self, layer: Layer<T>) -> Result<&mut Self> {
        let params = layer.params();
        if let Some(first) = params.first() {
            if params.iter().any(|p| p.device() != first.device()) { return Err(invalid("Layer parameters are on diff device")); }
        }

        let inited = self.embedding.is_some() || !self.layers.is_empty();
        for p in &params {
            if inited && p.device() != self.device { return Err(invalid("Layer params must use the models device")); }
        }
        if !inited && !params.is_empty() { self.device = params[0].device(); }        
        let mut last_features = None;
        for previous in self.layers.iter().rev() {
            let previous = previous.unwrapped();
            match previous {
                Layer::Dense(d) => {last_features = Some(d.output_size());break;},
                Layer::Conv2d(d) => {last_features = Some(d.out_channels);break;},
                Layer::Conv1d(d) => {last_features = Some(d.out_channels);break;},
                Layer::ConvTranspose1d(d) => {last_features = Some(d.out_channels);break;},
                Layer::ConvTranspose2d(d) => {last_features = Some(d.out_channels);break;},
                Layer::LayerNorm(n) => {last_features = Some(n.features);break;},
                Layer::RMSNorm(n) => {last_features = Some(n.features);break;},
                Layer::BatchNorm1d(n) => {last_features = Some(n.features);break;},
                Layer::PRelu(n) => {last_features = Some(n.features);break;},
                Layer::Flatten => break,
                Layer::Lstm(d) => {last_features = Some(d.hidden_sz);break;},
                Layer::Gru(d) => {last_features = Some(d.hidden_sz);break;},
                Layer::MultiHeadAttention(d) => {last_features = Some(d.embed_dim);break;},
                Layer::Transformer(d) => {last_features = Some(d.embed_dim);break;},
                _ => {}
            }
        }
        let next_layer = layer.unwrapped();
        if let (Some(last), Layer::Dense(next)) = (last_features, next_layer) {
            if last != next.input_size() { return Err(invalid(format!("Input size {} does not match previous feature size {last}",next.input_size()))); }
        }

        if let (Some(last), Layer::LayerNorm(next)) = (last_features, next_layer) {
            if last != next.features { return Err(invalid(format!("Layer norm features {} does not match previous feature size {last}",next.features))); }
        }

        if let (Some(last), Layer::RMSNorm(next)) = (last_features, next_layer) {
            if last != next.features { return Err(invalid(format!("RMS norm features {} does not match previous feature size {last}",next.features))); }
        }

        if let (Some(last), Layer::BatchNorm1d(next)) = (last_features, next_layer) {
            if last != next.features { return Err(invalid(format!("Batch norm features {} does not match previous feature size {last}",next.features))); }
        }

        if let (Some(last), Layer::Conv1d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::Conv2d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::ConvTranspose1d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::ConvTranspose2d(next)) = (last_features, next_layer) {
            if last != next.in_channels { return Err(invalid(format!("Convolution channels {} do not match previous feature count {last}",next.in_channels))); }
        }

        if let (Some(last), Layer::Lstm(next)) = (last_features, next_layer) {
            if last != next.input_sz { return Err(invalid(format!("LSTM input size {} does not match previous feature count {last}",next.input_sz))); }
        }

        if let (Some(last), Layer::Gru(next)) = (last_features, next_layer) {
            if last != next.input_sz { return Err(invalid(format!("GRU input size {} does not match previous feature count {last}",next.input_sz))); }
        }

        if let (Some(last), Layer::MultiHeadAttention(next)) = (last_features, next_layer) {
            if last != next.embed_dim { return Err(invalid(format!("Attention embedding size {} does not match previous feature count {last}",next.embed_dim))); }
        }

        if let (Some(last), Layer::Transformer(next)) = (last_features, next_layer) {
            if last != next.embed_dim { return Err(invalid(format!("Transformer embedding size {} does not match previous feature count {last}",next.embed_dim))); }
        }

        self.layers.push(layer);
        Ok(self)
    }
    // ---------------------------------------------- Dense -----------------------------------------------

    /// Adds a Dense layer
    pub fn emplace_dense(&mut self,input_size: usize,output_size: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::Dense(Dense::new_with_initializers(input_size,output_size,activation,initializer,Initializer::Zeros,rng,self.device)?))
    }

    /// Adds a Dense layer with defaults for Relu, KaimingUniform init
    pub fn add_dense(&mut self,input_size: usize,output_size: usize) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::Dense(Dense::new_with_initializers(input_size,output_size,Activation::Relu,Initializer::KaimingUniform,Initializer::Zeros,&mut z,self.device)?))
    }

    /// Adds a preinitialised Dense layer
    pub fn append_dense(&mut self,layer: Dense<T>) -> Result<&mut Self>{
        self.add_layer(Layer::Dense(layer))
    }

    // ---------------------------------------------- Conv2D -----------------------------------------------

    /// Adds a Conv2D layer
    pub fn emplace_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::Conv2d(Conv2d::new(in_channels,out_channels,kernel,stride,padding,activation,initializer,rng,self.device)?))
    }

    /// Adds a Conv2D layer with defaults for Relu, KaimingUniform init
    pub fn add_conv2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::Conv2d(Conv2d::new(in_channels,out_channels,kernel,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }
    
    /// Adds a preinitialised Conv2D layer
    pub fn append_conv2d(&mut self,layer: Conv2d<T>) -> Result<&mut Self> {
        self.add_layer(Layer::Conv2d(layer))
    }


    // ---------------------------------------------- Conv1D -----------------------------------------------

    /// Adds a Conv1D layer
    pub fn emplace_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::Conv1d(Conv1d::new(in_channels,out_channels,kernel_size,stride,padding,activation,initializer,rng,self.device)?))
    }

    /// Adds a Conv1D layer with defaults for Relu, KaimingUniform init
    pub fn add_conv1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::Conv1d(Conv1d::new(in_channels,out_channels,kernel_size,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }

    /// Adds a preinitialised Conv1D layer
    pub fn append_conv1d(&mut self,layer: Conv1d<T>) -> Result<&mut Self> {
        self.add_layer(Layer::Conv1d(layer))
    }


    // ---------------------------------------------- ConvTranspose2D -----------------------------------------------
    /// Adds a ConvTranspose2D layer
    pub fn emplace_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::ConvTranspose2d(ConvTranspose2d::new(in_channels,out_channels,kernel,stride,padding,activation,initializer,rng,self.device)?))
    }
    /// Adds a ConvTranspose2D layer
    pub fn add_conv_transpose2d(&mut self,in_channels: usize,out_channels: usize,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::ConvTranspose2d(ConvTranspose2d::new(in_channels,out_channels,kernel,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }
    /// Adds a preinitialised ConvTranspose2D layer
    pub fn append_conv_transpose2d(&mut self,layer: ConvTranspose2d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose2d(layer)) }

    // ---------------------------------------------- ConvTranspose1D -----------------------------------------------
    /// Adds a ConvTranspose1D layer
    pub fn emplace_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize,activation: Activation,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> {
        self.add_layer(Layer::ConvTranspose1d(ConvTranspose1d::new(in_channels,out_channels,kernel_size,stride,padding,activation,initializer,rng,self.device)?))
    }
    /// Adds a ConvTranspose1D layer
    pub fn add_conv_transpose1d(&mut self,in_channels: usize,out_channels: usize,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> {
        let mut z = self.rng.clone();
        self.add_layer(Layer::ConvTranspose1d(ConvTranspose1d::new(in_channels,out_channels,kernel_size,stride,padding,Activation::Relu,Initializer::KaimingUniform,&mut z,self.device)?))
    }
    /// Adds a preinitialised ConvTranspose1D layer
    pub fn append_conv_transpose1d(&mut self,layer: ConvTranspose1d<T>) -> Result<&mut Self> { self.add_layer(Layer::ConvTranspose1d(layer)) }

    // ---------------------------------------------- Dropout -----------------------------------------------
    /// Adds a Dropout layer
    pub fn emplace_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }
    /// Adds a Dropout layer
    pub fn add_dropout(&mut self, probability: f64) -> Result<&mut Self> { self.add_layer(Layer::Dropout(Dropout::new(probability)?)) }
    /// Adds a preinitialised Dropout layer
    pub fn append_dropout(&mut self, layer: Dropout) -> Result<&mut Self> {self.add_layer(Layer::Dropout(layer)) }

    // ---------------------------------------------- LayerNorm -----------------------------------------------
    /// Adds a LayerNorm layer
    pub fn emplace_layer_norm(&mut self, features: usize, epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,epsilon,self.device)?)) }
    /// Adds a LayerNorm layer with eps = 1e-5
    pub fn add_layer_norm(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(LayerNorm::new(features,T::from_f32(1e-5),self.device)?)) }
    /// Adds a preinitialised LayerNorm layer
    pub fn append_layer_norm(&mut self,layer: LayerNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::LayerNorm(layer)) }

    // ---------------------------------------------- RMSNorm -----------------------------------------------
    /// Adds a RMSNorm layer
    pub fn emplace_rms_norm(&mut self,features: usize,epsilon: T) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,epsilon,self.device)?)) }
    /// Adds a RMSNorm layer with eps = 1e-5
    pub fn add_rms_norm(&mut self,features: usize) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(RMSNorm::new(features,T::from_f32(1e-5),self.device)?)) }
    /// Adds a preinitialised RMSNorm layer
    pub fn append_rms_norm(&mut self,layer: RMSNorm<T>) -> Result<&mut Self> { self.add_layer(Layer::RMSNorm(layer)) }

    // ---------------------------------------------- LayerNorm -----------------------------------------------
    /// Adds a BatchNorm1D layer
    pub fn emplace_batch_norm1d(&mut self,features: usize,epsilon: T,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,epsilon,momentum,self.device)?)) }
    /// Adds a BatchNorm1D layer with eps = 1e-5
    pub fn add_batch_norm1d(&mut self,features: usize,momentum: T) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(BatchNorm1d::new(features,T::from_f32(1e-5),momentum,self.device)?)) }
    /// Adds a preinitialised BatchNorm1D layer
    pub fn append_batch_norm1d(&mut self,layer: BatchNorm1d<T>) -> Result<&mut Self> { self.add_layer(Layer::BatchNorm1d(layer)) }

    // ---------------------------------------------- Prelu -----------------------------------------------
    /// Adds a Prelu layer
    pub fn emplace_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) } 
    /// Adds a Prelu layer
    pub fn add_prelu(&mut self, features: usize) -> Result<&mut Self> { self.add_layer(Layer::PRelu(PRelu::new(features, self.device)?)) }   
    /// Adds a preinitialised Prelu layer
    pub fn append_prelu(&mut self,layer: PRelu<T>) -> Result<&mut Self> { self.add_layer(Layer::PRelu(layer)) }


    // ---------------------------------------------- Activation -----------------------------------------------
    /// Adds a Activation layer
    pub fn emplace_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }
    /// Adds a Activation layer
    pub fn add_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }
    /// Adds a Activation layer
    pub fn append_activation(&mut self, activation: Activation) -> Result<&mut Self> { self.add_layer(Layer::Activation(activation)) }
    
    // ---------------------------------------------- Flatten -----------------------------------------------
    /// Adds a Flatten layer
    pub fn emplace_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }
    /// Adds a Flatten layer
    pub fn add_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }
    /// Adds a Flatten layer
    pub fn append_flatten(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Flatten) }

    // ---------------------------------------------- Identity -----------------------------------------------
    /// Adds a Identity layer
    pub fn emplace_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }
    /// Adds a Identity layer
    pub fn add_identity(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Identity(Identity::new())) }
    /// Adds a preinitilised Identity layer
    pub fn append_identity(&mut self,layer: Identity) -> Result<&mut Self> { self.add_layer(Layer::Identity(layer)) }


    // ---------------------------------------------- Unflatten -----------------------------------------------
    /// Adds a Unflatten layer
    pub fn emplace_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }
    /// Adds a Unflatten layer
    pub fn add_unflatten(&mut self,dim: isize,unflattened_size: Vec<usize>) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(Unflatten::new(dim,unflattened_size)?)) }
    /// Adds a preintialised Unflatten layer
    pub fn append_unflatten(&mut self,layer: Unflatten) -> Result<&mut Self> { self.add_layer(Layer::Unflatten(layer)) }

    // ---------------------------------------------- GlobalAvgPool2D -----------------------------------------------
    /// Adds a GlobalAvgPool2D layer
    pub fn emplace_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}
    /// Adds a GlobalAvgPool2D layer
    pub fn add_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}
    /// Adds a GlobalAvgPool2D layer
    pub fn append_global_avg_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool2d)}

    // ---------------------------------------------- GlobalMaxPool2D -----------------------------------------------
    /// Adds a GlobalMaxPool2D layer
    pub fn emplace_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }
    /// Adds a GlobalMaxPool2D layer
    pub fn add_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }
    /// Adds a GlobalMaxPool2D layer
    pub fn append_global_max_pool2d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool2d) }

    // ---------------------------------------------- GlobalAvgPool1D -----------------------------------------------
    /// Adds a GlobalAvgPool1D layer
    pub fn emplace_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }
    /// Adds a GlobalAvgPool1D layer
    pub fn add_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }
    /// Adds a GlobalAvgPool1D layer
    pub fn append_global_avg_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalAvgPool1d) }

    // ---------------------------------------------- GlobalMaxPool1D -----------------------------------------------
    /// Adds a GlobalMaxPool1D layer
    pub fn emplace_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }
    /// Adds a GlobalMaxPool1D layer
    pub fn add_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }
    /// Adds a GlobalMaxPool1D layer
    pub fn append_global_max_pool1d(&mut self) -> Result<&mut Self> { self.add_layer(Layer::GlobalMaxPool1d) }

    // ---------------------------------------------- MaxPool1D -----------------------------------------------
    /// Adds a MaxPool1D layer
    pub fn emplace_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }
    /// Adds a MaxPool1D layer
    pub fn add_max_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(MaxPool1d::new(kernel_size,stride,padding)?)) }
    /// Adds a preinitialised MaxPool1D layer
    pub fn append_max_pool1d(&mut self,layer: MaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool1d(layer)) }


    // ---------------------------------------------- AvgPool1D -----------------------------------------------
    /// Adds a AvgPool1D layer
    pub fn emplace_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize,count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,count_pad)?)) }
    /// Adds a AvgPool1D layer with count_pad=True
    pub fn add_avg_pool1d(&mut self,kernel_size: usize,stride: usize,padding: usize) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(AvgPool1d::new(kernel_size,stride,padding,true)?)) }
    /// Adds a preinitiLised AvgPool1D layer
    pub fn append_avg_pool1d(&mut self,layer: AvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool1d(layer)) }

    // ---------------------------------------------- MaxPool2D -----------------------------------------------
    /// Adds a MaxPool2D layer
    pub fn emplace_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }
    /// Adds a MaxPool2D layer
    pub fn add_max_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(MaxPool2d::new(kernel, stride, padding)?)) }
    /// Adds a preinitialised MaxPool2D layer
    pub fn append_max_pool2d(&mut self,layer: MaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::MaxPool2d(layer)) }

    // ---------------------------------------------- AvgPool2D -----------------------------------------------
    /// Adds a AvgPool2D layer
    pub fn emplace_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize),count_pad: bool) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,count_pad)?)) }
    /// Adds a AvgPool2D layer with count_pad=True
    pub fn add_avg_pool2d(&mut self,kernel: (usize, usize),stride: (usize, usize),padding: (usize, usize)) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(AvgPool2d::new(kernel,stride,padding,true)?)) }
    /// Adds a preinitialised AvgPool2D layer
    pub fn append_avg_pool2d(&mut self,layer: AvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AvgPool2d(layer)) }

    // ---------------------------------------------- AdaptiveMaxPool1D -----------------------------------------------
    /// Adds an AdaptiveMaxPool1D layer
    pub fn emplace_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }
    /// Adds an AdaptiveMaxPool1D layer
    pub fn add_adaptive_max_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(AdaptiveMaxPool1d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveMaxPool1D layer
    pub fn append_adaptive_max_pool1d(&mut self,layer: AdaptiveMaxPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool1d(layer)) }

    // ---------------------------------------------- AdaptiveAvgPool1D -----------------------------------------------
    /// Adds an AdaptiveAvgPool1D layer
    pub fn emplace_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }
    /// Adds an AdaptiveAvgPool1D layer
    pub fn add_adaptive_avg_pool1d(&mut self,output_size: usize) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(AdaptiveAvgPool1d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveAvgPool1D layer
    pub fn append_adaptive_avg_pool1d(&mut self,layer: AdaptiveAvgPool1d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool1d(layer)) }

    // ---------------------------------------------- AdaptiveMaxPool2D -----------------------------------------------
    /// Adds an AdaptiveMaxPool2D layer
    pub fn emplace_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }
    /// Adds an AdaptiveMaxPool2D layer
    pub fn add_adaptive_max_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(AdaptiveMaxPool2d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveMaxPool2D layer
    pub fn append_adaptive_max_pool2d(&mut self,layer: AdaptiveMaxPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveMaxPool2d(layer)) }

    // ---------------------------------------------- AdaptiveAvgPool2D -----------------------------------------------
    /// Adds an AdaptiveAvgPool2D layer
    pub fn emplace_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }
    /// Adds an AdaptiveAvgPool2D layer
    pub fn add_adaptive_avg_pool2d(&mut self,output_size: (usize,usize)) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(AdaptiveAvgPool2d::new(output_size)?)) }
    /// Adds a preinitialised AdaptiveAvgPool2D layer
    pub fn append_adaptive_avg_pool2d(&mut self,layer: AdaptiveAvgPool2d) -> Result<&mut Self> { self.add_layer(Layer::AdaptiveAvgPool2d(layer)) }


    // ---------------------------------------------- Residual -----------------------------------------------
    /// Adds a Residual layer
    pub fn emplace_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }
    /// Adds a Residual layer
    pub fn add_residual(&mut self, layers: Vec<Layer<T>>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(ResidualBlock::new(layers)?))) }
    /// Adds a preinitialised Residual layer
    pub fn append_residual(&mut self, layer: ResidualBlock<T>) -> Result<&mut Self> { self.add_layer(Layer::Residual(Box::new(layer))) }

    // ---------------------------------------------- LSTM -----------------------------------------------
    /// Adds an LSTM layer with the selected initializer
    pub fn emplace_lstm(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Lstm(Lstm::new(input_size,hidden_size,initializer,rng,self.device)?)) }

    /// Adds an LSTM layer with default Xavier uniform initialization
    pub fn add_lstm(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Lstm(Lstm::new(input_size,hidden_size,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds a preinitialized LSTM layer
    pub fn append_lstm(&mut self,layer: Lstm<T>) -> Result<&mut Self> { self.add_layer(Layer::Lstm(layer)) }

    // ---------------------------------------------- GRU -----------------------------------------------
    /// Adds a GRU layer with the selected initializer
    pub fn emplace_gru(&mut self,input_size: usize,hidden_size: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Gru(Gru::new(input_size,hidden_size,initializer,rng,self.device)?)) }

    /// Adds a GRU layer with default Xavier uniform initialization
    pub fn add_gru(&mut self,input_size: usize,hidden_size: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Gru(Gru::new(input_size,hidden_size,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds a preinitialized GRU layer
    pub fn append_gru(&mut self,layer: Gru<T>) -> Result<&mut Self> { self.add_layer(Layer::Gru(layer)) }

    // ------------------------------------------- Attention --------------------------------------------
    /// Adds scaled dot-product self-attention without learned projections.
    pub fn add_attention(&mut self) -> Result<&mut Self> { self.add_layer(Layer::Attention(Attention::new())) }


    // ------------------------------------------- MultiHeadAttention --------------------------------------------
    /// Adds multi-head attention with the selected initializer
    pub fn emplace_multihead_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,rng,self.device)?)) }
    /// Adds multi-head attention with the selected initializer
    pub fn emplace_mh_attention(&mut self,embed_dim: usize,num_heads: usize,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new(embed_dim,num_heads,initializer,rng,self.device)?)) }

    /// Adds multi-head attention with default Xavier uniform initialization.
    pub fn add_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.emplace_multihead_attention(embed_dim,num_heads,Initializer::XavierUniform,&mut rng)
    }
    /// Adds multi-head attention with default Xavier uniform initialization.
    pub fn add_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.emplace_multihead_attention(embed_dim,num_heads,Initializer::XavierUniform,&mut rng)
    }

    /// Adds a causal multi-head attention layer with default Xavier uniform initialization.
    pub fn add_causal_multihead_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new_causal(embed_dim,num_heads,Initializer::XavierUniform,&mut rng,self.device)?))
    }
    /// Adds a causal multi-head attention layer with default Xavier uniform initialization.
    pub fn add_causal_mh_attention(&mut self,embed_dim: usize,num_heads: usize) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::MultiHeadAttention(MultiHeadAttention::new_causal(embed_dim,num_heads,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds a preinitialized multi-head attention layer.
    pub fn append_multihead_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }
    /// Adds a preinitialized multi-head attention layer.
    pub fn append_mh_attention(&mut self,layer: MultiHeadAttention<T>) -> Result<&mut Self> { self.add_layer(Layer::MultiHeadAttention(layer)) }

    // ------------------------------------------- Transformer --------------------------------------------
    /// Adds a transformer encoder block with default Xavier uniform initialization.
    pub fn add_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,Initializer::XavierUniform,&mut rng,self.device)?))
    }
    /// Adds a transformer encoder block with default Xavier uniform initialization.
    pub fn add_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64) -> Result<&mut Self> {
        let mut rng = self.rng.clone();
        self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,Initializer::XavierUniform,&mut rng,self.device)?))
    }

    /// Adds sinusoidal position embedding transforn to [batch, sequence, embed_dim] inputs
    pub fn add_sinusoidal_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }
    /// Adds sinusoidal position embedding transforn to [batch, sequence, embed_dim] inputs
    pub fn add_sin_encoder(&mut self) -> Result<&mut Self> { self.add_layer(Layer::SinusoidalPositionalEncoding(SinusoidalPositionalEncoding::new())) }

    /// Adds rotary positional encoding (RoPE) with the default frequency base.
    pub fn add_rotary_positional_encoding(&mut self) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new())) }
    /// Adds rotary positional encoding with a custom frequency base.
    pub fn add_rope(&mut self, base: f64) -> Result<&mut Self> { self.add_layer(Layer::RotaryPositionalEncoding(RotaryPositionalEncoding::new_with_base(base)?)) }

    /// Adds a transformer encoder block with the selected initializer.
    pub fn emplace_transformer_encoder(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,initializer,rng,self.device)?)) }
    /// Adds a transformer encoder block with the selected initializer.
    pub fn emplace_transformer(&mut self,embed_dim: usize,num_heads: usize,feedforward_dim: usize,dropout: f64,initializer: Initializer,rng: &mut Rng) -> Result<&mut Self> { self.add_layer(Layer::Transformer(TransformerEncoderLayer::new(embed_dim,num_heads,feedforward_dim,dropout,initializer,rng,self.device)?)) }

    /// Adds a preinitialized transformer encoder block.
    pub fn append_transformer_encoder(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }
    /// Adds a preinitialized transformer encoder block.
    pub fn append_transformer(&mut self,layer: TransformerEncoderLayer<T>) -> Result<&mut Self> { self.add_layer(Layer::Transformer(layer)) }

    /// Inference fwd
    /// Dropout layer is disabled and layernorm use running stats 
    pub fn forward(&self, input: &Tensor<T>) -> Result<Tensor<T>> {
        self.validate_input(input)?;
        let mut value = input.clone();
        for layer in &self.layers { value = layer.forward(&value)?; }
        Ok(value)
    }

    /// Same as forward
    pub fn predict(&self, input: &Tensor<T>) -> Result<Tensor<T>> { self.forward(input) }

    /// Predict the class
    pub fn predict_classes(&self, input: &Tensor<T>) -> Result<Tensor<i32>> {
        if self.output_size().unwrap_or(0) < 2 {return Err(invalid("predict_classes require at least 2 outputs"));}
        Ok(self.forward(input)?.argmax(-1, false)?)
    }

    /// Returns the accuracy of predictions of the network for the input
    pub fn accuracy(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<f64> {
        let pred = self.predict_classes(input)?;
        let exp = target.argmax(-1, false)?;
        Ok(pred.eq_t(&exp)?.sum_all()? as f64 / input.shape()[0] as f64)
    }

    /// Run a batch of integer token sequences with embedding.
    pub fn forward_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> {
        let embedding = self.embedding.as_ref().ok_or_else(|| invalid("No embedding layer found"))?;
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 { return Err(invalid("Token input must have shape [batch, sequence] with non zero dims")); }
        if token_ids.device() != self.device { return Err(invalid("Token id and model params must be on same dev")); }
        let embedded = embedding.forward(token_ids)?;
        if self.layers.is_empty() { Ok(embedded) } else { self.forward(&embedded) }
    }

    /// Same as forward_tokens
    pub fn predict_tokens(&self, token_ids: &Tensor<i32>) -> Result<Tensor<T>> { self.forward_tokens(token_ids) }

    /// Forward, autograd backward, then optim update for one mini-batch.
    pub fn train_on_batch(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {
        self.validate_dataset_pair(input, target)?;
        self.train_graph_on_batch(Comp::constant(input.clone()),target,loss,optim,Vec::new())
    }

    /// Train 1 batch of token id with shape [batch, sequence, ...] or preflattened [batch * sequence, ...]
    pub fn train_tokens_on_batch(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>) -> Result<T> {
        let embedding = self.embedding.as_ref().ok_or_else(|| invalid("No embedding layer found"))?;
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 { return Err(invalid("Input must have shape: [batch, sequence] with non zero dims")); }
        if token_ids.device() != self.device { return Err(invalid("Token id and model have to be on same device")); }
        if token_ids.device() != embedding.weights.device() { return Err(invalid("Token ids and embedding weight have to be on same device")); }
        let (batch, seq) = (token_ids.shape()[0], token_ids.shape()[1]);
        let indices = validate_token_indices(token_ids, embedding.vocab_sz)?;
        let weights = embedding.weights.clone();
        let embed_dim = embedding.embed_dim;
        let pfx = [batch, seq];
        let target = if target.shape().starts_with(&pfx) {
            target.clone()
        } else if target.shape().first() == Some(&(batch * seq)) {
            let mut sequence_shape = vec![batch as isize, seq as isize];
            sequence_shape.extend(target.shape()[1..].iter().map(|&d| d as isize));
            target.reshape(&sequence_shape)?
        } else {
            return Err(invalid("Targets must start with [batch, seq] or have a flattened token count [batch * seq,...]"));
        };
        target.same_device(&weights)?;
        let embedding_node = Comp::leaf(weights);
        let graph = embedding_node.index_select(0, &indices)?.reshape(&[batch as isize, seq as isize, embed_dim as isize])?;
        self.train_graph_on_batch(graph, &target, loss, optim, vec![embedding_node])
    }

    // internal use for doing backprop comp from the layers    
    fn train_graph_on_batch(&mut self,mut graph: Comp<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,mut param_comps: Vec<Comp<T>>) -> Result<T> {
        for layer in &mut self.layers {
            let (next, params) = layer.forward_graph(&graph, true, &mut self.rng)?;
            graph = next;
            param_comps.extend(params);
        }
        let loss_node = if graph.ndim() == 3 && matches!(loss, Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) {
            let (batch, seq, classes) = (graph.shape()[0], graph.shape()[1], graph.shape()[2]);
            let flat_graph = graph.reshape(&[(batch * seq) as isize, classes as isize])?;
            let flat_target = target.reshape(&[(batch * seq) as isize, classes as isize])?;
            loss_comp(&flat_graph, &flat_target, loss)?
        } else {
            loss_comp(&graph, target, loss)?
        };
        let loss_data = loss_node.item()?;
        loss_node.backward()?;
        let mut grads = Vec::with_capacity(param_comps.len());
        for node in param_comps{ grads.push(node.grad().ok_or_else(|| invalid("autograd did not produce a parameter gradient"))?); }
        let mut params = self.params();
        optim.update(&mut params, &grads)?;
        self.set_parameters(&params)?;
        Ok(loss_data)
    }

    /// Fit using normal layer pass, with no scheduler
    pub fn fit(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, None) }

    /// Fit using the provided scheduler and optimsier
    pub fn fit_with(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {
        self.validate_dataset_pair(input, target)?;
        if options.epochs == 0 || options.batch_size == 0 { return Err(invalid("Epochs and batch size must be non zero")); }
        let mut rng = Rng::seed(options.seed);
        let mut indices: Vec<usize> = (0..input.shape()[0]).collect();
        let mut hist = Vec::with_capacity(options.epochs);
        for e in 0..options.epochs {
            if let Some(schedule) = scheduler.as_deref_mut() { schedule.step(e, optim)?; }
            // Shuffle data at start of each epoch 
            if options.shuffle { for i in (1..indices.len()).rev() { indices.swap(i, (rng.uniform() * (i + 1) as f64) as usize); } }
            let mut w_loss = 0.0;
            let mut seen = 0usize;
            for batch in indices.chunks(options.batch_size) {
                let x = input.index_select(0, batch)?;
                let y = target.index_select(0, batch)?;
                let v = self.train_on_batch(&x, &y, loss, optim)?;
                w_loss += v.to_f64() * batch.len() as f64; // weighted loss
                seen += batch.len();
            }
            hist.push(EpochMetrics {epoch: e + 1,loss: w_loss / seen as f64,samples: seen});
        }
        Ok(hist)
    }

    /// Fit using the provided scheduler and optimsier
    pub fn fit_with_sched(&mut self,input: &Tensor<T>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> { self.fit_with(input, target, loss, optim, options, Some(scheduler)) }

    /// Fit tokens using provided sched and optim
    pub fn fit_tok_with(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,mut scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {
        if self.embedding.is_none() { return Err(invalid("No embedding layer")); }
        if token_ids.ndim() != 2 || token_ids.shape()[0] == 0 || token_ids.shape()[1] == 0 {return Err(invalid("Tokens must have shape [batch, sequence] with non zero dimsm"));}
        if target.ndim() < 2 || target.shape()[0] != token_ids.shape()[0] || target.shape()[1] != token_ids.shape()[1]{ return Err(invalid("Target must have [batch, sequence] leading dims"));}
        if token_ids.device() != self.device { return Err(invalid("Token ids and model params must be on the same dev")); }
        if options.epochs == 0 || options.batch_size == 0 { return Err(invalid("Epochs and batch size must be non zero"));}
        let embedding_weights = self.embedding.as_ref().ok_or_else(|| invalid("No embedding layer "))?.weights.clone();
        target.same_device(&embedding_weights)?;
        let mut rng = Rng::seed(options.seed);
        let mut indices: Vec<usize> = (0..token_ids.shape()[0]).collect();
        let tok_per_seq = token_ids.shape()[1];
        let mut hist = Vec::with_capacity(options.epochs);
        for e in 0..options.epochs {
            if let Some(schedule) = scheduler.as_deref_mut() { schedule.step(e, optim)?; }
            // Shuffle data every epoch
            if options.shuffle { for i in (1..indices.len()).rev() { indices.swap(i,  (rng.uniform() * (i + 1) as f64) as usize); } }
            let mut w_loss = 0.0;
            let mut n_tok = 0usize;
            let mut n_seq = 0usize;
            for batch in indices.chunks(options.batch_size) {
                let x = token_ids.index_select(0, batch)?;
                let y = target.index_select(0, batch)?;
                let tok_cnt = batch.len() * tok_per_seq;
                let v = self.train_tokens_on_batch(&x, &y, loss, optim)?;
                w_loss += v.to_f64() * tok_cnt as f64;
                n_tok += tok_cnt;
                n_seq += batch.len();
            }
            hist.push(EpochMetrics {epoch: e + 1,loss: w_loss / n_tok as f64,samples: n_seq});
        }
        Ok(hist)
    }

    /// Fits token without sched
    pub fn fit_tok(&mut self,token_ids: &Tensor<i32>,target: &Tensor<T>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_with(token_ids, target, loss, optim, options, None) }


    /// Fits token class index using sched and loss
    pub fn fit_tok_classidx_with(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: Option<&mut LrScheduler<T>>) -> Result<Vec<EpochMetrics>> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("CCELoss required for fitting classes")); }
        if token_ids.ndim() != 2 || labels.shape() != token_ids.shape() { return Err(invalid("Labels and token id shape must be [batch, seq]")); }
        self.fit_tok_with(token_ids, &one_hot::<T>(labels,self.output_size().ok_or_else(|| invalid("Network has no output"))?, self.device)?, loss, optim, options, scheduler)
    }
    
    /// Fits token class index without sched using CCELoss
    pub fn fit_tok_classidx(&mut self,token_ids: &Tensor<i32>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_tok_classidx_with(token_ids,labels,Loss::CategoricalCrossEntropy,optim,options,None) }


    /// Fit input taht is categorical using loss
    pub fn fit_classidx_with(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("CCELoss required for class idx fitting")); }
        if labels.ndim() != 1 || labels.shape()[0] != input.shape().first().copied().unwrap_or(0) { return Err(invalid("Labels and input must have shape [batch]")); }
        self.fit(input, &one_hot::<T>(labels, self.output_size().ok_or_else(|| invalid("Network has no output"))?, self.device)?, loss, optim, options)
    }

    /// Fit input that is catgorical using CCELoss
    pub fn fit_classidx(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,optim: &mut Optimizer<T>,options: &FitOptions) -> Result<Vec<EpochMetrics>> { self.fit_classidx_with(input,labels,Loss::CategoricalCrossEntropy,optim,options) }


    /// Fit input that is catgorical using a schedule
    pub fn fit_classidx_with_sched(&mut self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss,optim: &mut Optimizer<T>,options: &FitOptions,scheduler: &mut LrScheduler<T>) -> Result<Vec<EpochMetrics>> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("CCELoss required for class idx fitting")); }
        if labels.ndim() != 1 || labels.shape()[0] != input.shape().first().copied().unwrap_or(0) { return Err(invalid("Labels and input must have shape [batch]")); }
        self.fit_with_sched(input,&one_hot::<T>(labels,self.output_size().ok_or_else(|| invalid("network has no output layer"))?, self.device)?, loss, optim, options, scheduler)
    }

    pub fn eval_classidx(&self,input: &Tensor<T>,labels: &Tensor<i32>,loss: Loss) -> Result<T> {
        if !matches!(loss,Loss::CategoricalCrossEntropy | Loss::CategoricalCrossEntropyWithLogits) { return Err(invalid("Class idx eval is only for CCELoss")); }
        let classes = self.output_size().ok_or_else(|| invalid("Network has no output"))?;
        if labels.ndim() != 1 || labels.shape()[0] != input.shape().first().copied().unwrap_or(0) { return Err(invalid("Class labels and input must have shape [batch]")); }
        self.eval(input, &one_hot::<T>(labels, classes, self.device)?, loss)
    }

    pub fn eval(&self, input: &Tensor<T>, target: &Tensor<T>, loss: Loss) -> Result<T> {
        self.validate_dataset_pair(input, target)?;
        metrics_loss_value(&self.forward(input)?, target, loss)
    }

    /// Validates if input is proper to the sequential api
    pub fn validate_input(&self, input: &Tensor<T>) -> Result<()> {
        if self.layers.is_empty() { return Err(invalid("Network is empty")); }
        if input.ndim() < 2 || input.shape()[0] == 0 { return Err(invalid("Network must have batch and one param dim atleast")); }
        if input.device() != self.device { return Err(invalid(format!("Input on {}, but model is on {}",input.device(),self.device))); }
        Ok(())
    }

    /// Validates input and target pair
    pub fn validate_dataset_pair(&self, input: &Tensor<T>, target: &Tensor<T>) -> Result<()> {
        self.validate_input(input)?;
        if target.shape().first() != input.shape().first() { return Err(invalid("No of samples/batches isnt same for input and target")); }
        input.same_device(target)?;
        Ok(())
    }


}
```

### `src/optim.rs`

- 13,304 bytes; 232 lines; SHA-256 `06b17435ca5a0dae90dc9bcfec125f8458fb2576509e0fbb2da3ddc54d499ce2`.

```rust
use Tensors::{dtype::Float, tensor::Tensor};
use crate::common::{Result, invalid, valid_nonnegative, valid_positive, valid_unit};

/// Epoch based lr sched
#[derive(Clone, Copy, Debug, PartialEq)]
pub enum  LrSched{
    /// lr * gamma for every step_size 
    Step { step_size: usize, gamma: f64 },
    /// lr * gamma every epoch
    Exponential { gamma: f64 },
    /// Go from lr -> lb_lr in steps, slow lr reduction at start then fast descent
    /// lr = lb_lr + 0.5 * (ub_lr - lb_lr) * (1 + cos(pi * t /T)) , T is total steps,t is current step
    CosineAnnealing {steps: usize,lb_lr: f64},
}

#[derive(Clone, Debug)]
pub struct LrScheduler<T: Float> {
    schedule: LrSched,
    base_lr: T,
    last_epoch: Option<usize>,
}

impl<T: Float> LrScheduler<T> {
    pub fn new(schedule: LrSched, base_lr: T) -> Result<Self> {
        if !base_lr.to_f64().is_finite() || base_lr <= T::zero() { return Err(invalid("base learning rate must be finite and positive")); }
        let valid = match schedule {
            LrSched::Step { step_size, gamma } => { step_size > 0 && valid_positive(gamma) }
            LrSched::Exponential { gamma } => valid_positive(gamma),
            LrSched::CosineAnnealing {steps,lb_lr} => { steps > 0 && lb_lr.is_finite() && lb_lr >= 0.0 && lb_lr <= base_lr.to_f64() }
        };
        if !valid { return Err(invalid("invalid LR sched params")); }
        Ok(Self {schedule,base_lr,last_epoch: None})
    }
    pub fn step_decay(base_lr: T, step_size: usize, gamma: f64) -> Result<Self> { Self::new(LrSched::Step { step_size, gamma },base_lr) }
    pub fn exponential(base_lr: T, gamma: f64) -> Result<Self> { Self::new(LrSched::Exponential { gamma },base_lr) }
    pub fn cosine_annealing(lr: T,steps: usize,lb_lr: T) -> Result<Self> { Self::new(LrSched::CosineAnnealing {steps,lb_lr:lb_lr.to_f64()},lr) }
    pub fn schedule(&self) -> LrSched { self.schedule }
    pub fn last_epoch(&self) -> Option<usize> { self.last_epoch}

    pub fn step(&mut self, epoch: usize,optimizer: &mut Optimizer<T>) -> Result<T> {
        if self.last_epoch.is_some_and(|prev| epoch < prev) { return Err(invalid("learning-rate scheduler epochs must be monotonic")); }
        let base = self.base_lr.to_f64();
        let rate = T::from_f64(match self.schedule {
            LrSched::Step { step_size, gamma } => { base * gamma.powf((epoch / step_size) as f64)}
            LrSched::Exponential { gamma } => base * gamma.powf(epoch as f64),
            LrSched::CosineAnnealing {steps,lb_lr} => {
            // lr = lb_lr + 0.5 * (ub_lr - lb_lr) * (1 + cos(pi * t /T)) , T is total steps,t is curr step
            lb_lr + (base - lb_lr) * (1.0 + (std::f64::consts::PI * epoch.min(steps) as f64 / steps as f64).cos()) * 0.5
            }
        });
        optimizer.set_lr(rate)?;
        self.last_epoch = Some(epoch);
        Ok(rate)
    }
}

#[derive(Clone, Copy, Debug)]
pub enum OptimizerKind {
    Sgd,
    Momentum {momentum: f64},
    Nesterov {momentum: f64},
    RmsProp {rho: f64,epsilon: f64},
    Adagrad {epsilon: f64,lr_decay: f64,weight_decay: f64,initial_accumulator: f64},
    Adadelta {rho: f64,epsilon: f64},
    Adam {beta1: f64,beta2: f64,epsilon: f64},
    AdamW {beta1: f64,beta2: f64,epsilon: f64,weight_decay: f64},
}

pub struct Optimizer<T: Float> {
    pub lr: T,
    pub kind: OptimizerKind,
    pub max_grad_norm: Option<T>,
    dx: Vec<Tensor<T>>,
    dx2: Vec<Tensor<T>>,
    step: usize,
}

impl<T: Float> Optimizer<T> {

    // Used AI suggested defualts for params
    pub fn sgd(lr: T) -> Result<Self> { Self::new(lr, OptimizerKind::Sgd) }
    pub fn momentum(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Momentum { momentum }) }
    pub fn nesterov(lr: T, momentum: f64) -> Result<Self> { Self::new(lr, OptimizerKind::Nesterov { momentum }) }
    pub fn rmsprop(lr: T, rho: f64, epsilon: f64) -> Result<Self> { Self::new(lr, OptimizerKind::RmsProp { rho, epsilon }) }
    pub fn adam(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adam {beta1: 0.9,beta2: 0.999,epsilon: 1e-8}) }
    pub fn adamw(lr: T, weight_decay: f64) -> Result<Self> { Self::new(lr,OptimizerKind::AdamW {beta1: 0.9,beta2: 0.999,epsilon: 1e-8,weight_decay}) }
    pub fn adagrad(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adagrad {epsilon: 1e-10,lr_decay: 0.0,weight_decay: 0.0,initial_accumulator: 0.0}) }
    pub fn adadelta(lr: T) -> Result<Self> { Self::new(lr,OptimizerKind::Adadelta {rho: 0.9,epsilon: 1e-6}) }

    pub fn new(lr: T, kind: OptimizerKind) -> Result<Self> {
        if !lr.to_f64().is_finite() || lr <= T::zero() { return Err(invalid("Lr must be finite and positive")); }
        let valid = match kind {
            OptimizerKind::Sgd => true,
            OptimizerKind::Momentum { momentum } | OptimizerKind::Nesterov { momentum } => { valid_unit(momentum) }
            OptimizerKind::RmsProp { rho, epsilon } | OptimizerKind::Adadelta { rho, epsilon } => { valid_unit(rho) && valid_positive(epsilon) }
            OptimizerKind::Adam {beta1,beta2,epsilon} => valid_unit(beta1) && valid_unit(beta2) && valid_positive(epsilon),
            OptimizerKind::AdamW {beta1,beta2,epsilon,weight_decay} => {valid_unit(beta1) && valid_unit(beta2) && valid_positive(epsilon) && valid_nonnegative(weight_decay)} 
            OptimizerKind::Adagrad {epsilon,lr_decay,weight_decay,initial_accumulator,} => { valid_positive(epsilon) && valid_nonnegative(lr_decay) && valid_nonnegative(weight_decay) && valid_nonnegative(initial_accumulator) }
        };
        if !valid { return Err(invalid("optimizer coeffs must be in [0,1) and epsilon must be positive")); }
        Ok(Self {lr,kind,max_grad_norm: None,dx: Vec::new(),dx2: Vec::new(),step: 0})
    }

    pub fn reset(&mut self) {
        self.dx.clear();
        self.dx2.clear();
        self.step = 0;
    }
    
    pub fn step_count(&self) -> usize { self.step}
    
    pub fn set_lr(&mut self, lr: T) -> Result<()> {
        if !lr.to_f64().is_finite() || lr <= T::zero() { return Err(invalid("Lr must be finite and positive")); }
        self.lr = lr;
        Ok(())
    }

    pub fn with_grad_clip(mut self, max_norm: T) -> Result<Self> {
        if !max_norm.to_f64().is_finite() || max_norm <= T::zero() { return Err(invalid("Grad clip norm must be positive and finite")); }
        self.max_grad_norm = Some(max_norm);
        Ok(self)
    }

    pub fn update(&mut self, params: &mut [Tensor<T>], grads: &[Tensor<T>]) -> Result<()> {
        if params.len() != grads.len() { return Err(invalid("Diff no of param and grads recieved")); }
        for (p, g) in params.iter().zip(grads) {
            if p.shape() != g.shape() { return Err(invalid(format!("Grad shape {:?} does not match param shape {:?}",g.shape(),p.shape()))); }
            p.same_device(g)?;
        }

        let grads = if let Some(max_norm) = self.max_grad_norm {
            let t = grads.iter().map(Tensor::flatten).collect::<std::result::Result<Vec<Tensor<T>>, _>>()?;
            let refs: Vec<&Tensor<T>> = t.iter().collect();
            let norm = if refs.is_empty() { T::zero() } else { Tensor::cat(&refs, 0)?.square()?.sum_all()?.sqrt() };
            // Scale down the vecs to max of max_norm
            if norm > max_norm { grads.iter().map(|g| g.mul_scalar(max_norm / norm)).collect::<std::result::Result<Vec<_>, _>>()?} 
            else { grads.to_vec() }
        } else {
            grads.to_vec()
        };
        if self.dx.len() != params.len() || self.dx2.len() != params.len() || self.dx.iter().zip(params.iter()).any(|(m, p)| m.shape() != p.shape()) || self.dx2.iter().zip(params.iter()).any(|(v, p)| v.shape() != p.shape()) {
            self.dx = params.iter().map(Tensor::zeros_like).collect();
            self.dx2 = params.iter().map(|p| match self.kind {
                    OptimizerKind::Adagrad {initial_accumulator,..} => p.fill_like(T::from_f64(initial_accumulator)),
                    _ => p.zeros_like(),
                }).collect();
            self.step = 0;
        }
        
        self.step += 1;
        let lr = self.lr;
        for i in 0..params.len() {
            let update = match self.kind {
                // grad = grad
                OptimizerKind::Sgd => grads[i].clone(),
                // acc_grad = gamma * acc_grad+ cur_grad
                // update = acc_grad
                OptimizerKind::Momentum { momentum } => {
                    self.dx[i] = self.dx[i].mul_scalar(T::from_f64(momentum))?.add(&grads[i])?;
                    self.dx[i].clone()
                },
                // acc_grad = acc_grad * gamma + cur_grad
                // update = acc_grad * gamma + grad
                OptimizerKind::Nesterov { momentum } => {
                    self.dx[i] = self.dx[i].mul_scalar(T::from_f64(momentum))?.add(&grads[i])?;
                    grads[i].add(&self.dx[i].mul_scalar(T::from_f64(momentum))?)?
                },
                // acc_momentum = acc_momentum * rho + grad^2 * (1 - rho)\
                // update = grad / (sqrt(acc_momentum) + eps)
                OptimizerKind::RmsProp { rho, epsilon } => {
                    let rho = T::from_f64(rho);
                    self.dx2[i] = self.dx2[i].mul_scalar(rho)?.add(&grads[i].square()?.mul_scalar(T::one() - rho)?)?;
                    grads[i].div(&self.dx2[i].sqrt()?.add_scalar(T::from_f64(epsilon))?)?
                },
                // acc_grad = acc_grad * beta1 + grad * (1 - beta1)
                // acc_momentum = acc_momentum * beta2 + grad^2 * (1 - beta2)
                // Zero init bias during earlys timesteps
                // acc_grad = acc_grad / (1 - beta1^t)
                // acc_momentum = acc_momentum / (1 - beta2^t)
                // update = acc_momentum / (sqrt(acc_grad) + eps)
                OptimizerKind::Adam {beta1,beta2,epsilon} => {
                    let (b1, b2) = (T::from_f64(beta1), T::from_f64(beta2));
                    self.dx[i] = self.dx[i].mul_scalar(b1)?.add(&grads[i].mul_scalar(T::one() - b1)?)?;
                    self.dx2[i] = self.dx2[i].mul_scalar(b2)?.add(&grads[i].square()?.mul_scalar(T::one() - b2)?)?;
                    let m = self.dx[i].div_scalar(T::from_f64(1.0 - beta1.powf(self.step as f64)))?;
                    let v = self.dx2[i].div_scalar(T::from_f64(1.0 - beta2.powf(self.step as f64)))?;
                    m.div(&v.sqrt()?.add_scalar(T::from_f64(epsilon))?)?
                },
                // acc_grad = acc_grad * beta1 + grad * (1 - beta1)
                // acc_momentum = acc_momentum * beta2 + grad^2 * (1 - beta2)
                // Zero init bias during earlys timesteps
                // acc_grad = acc_grad / (1 - beta1^t)
                // acc_momentum = acc_momentum / (1 - beta2^t)
                // update = acc_momentum / (sqrt(acc_grad) + eps)
                // param = param - param * lr * decay - update * lr
                // param = param(1 - lr*decay) - update*lr
                OptimizerKind::AdamW {beta1,beta2,epsilon,..} => {
                    let (b1, b2) = (T::from_f64(beta1), T::from_f64(beta2));
                    self.dx[i] = self.dx[i].mul_scalar(b1)?.add(&grads[i].mul_scalar(T::one() - b1)?)?;
                    self.dx2[i] = self.dx2[i].mul_scalar(b2)?.add(&grads[i].square()?.mul_scalar(T::one() - b2)?)?;
                    let m = self.dx[i].div_scalar(T::from_f64(1.0 - beta1.powf(self.step as f64)))?;
                    let v = self.dx2[i].div_scalar(T::from_f64(1.0 - beta2.powf(self.step as f64)))?;
                    m.div(&v.sqrt()?.add_scalar(T::from_f64(epsilon))?)?
                },
                // Used AI to make adagrad sicne a bigt confused on formula
                OptimizerKind::Adagrad {epsilon,lr_decay,weight_decay,..} => {
                    let grad = if weight_decay != 0.0 {grads[i].add(&params[i].mul_scalar(T::from_f64(weight_decay))?)?} else {grads[i].clone()};
                    self.dx2[i] = self.dx2[i].add(&grad.square()?)?;
                    grad.div(&self.dx2[i].sqrt()?.add_scalar(T::from_f64(epsilon))?)?.mul_scalar(T::from_f64(1.0 / (1.0 + lr_decay * (self.step - 1) as f64)))?
                },
                // acc_grad = acc_grad * rho + (1 - rho) * grad^2
                // update = sqrt(acc_momentum + eps)/ sqrt(acc_grad + eps) * grad
                // acc_momentum = rho * acc_momentum + (1 - rho) * update^2
                OptimizerKind::Adadelta { rho, epsilon } => {
                    let rho = T::from_f64(rho);
                    self.dx[i] = self.dx[i].mul_scalar(rho)?.add(&grads[i].square()?.mul_scalar(T::one() - rho)?)?;
                    let update = self.dx2[i].add_scalar(T::from_f64(epsilon))?.sqrt()?.div(&self.dx[i].add_scalar(T::from_f64(epsilon))?.sqrt()?)?.mul(&grads[i])?;
                    self.dx2[i] = self.dx2[i].mul_scalar(rho)?.add(&update.square()?.mul_scalar(T::one() - rho)?)?;
                    update
                }
            };

            match self.kind {
                OptimizerKind::AdamW { weight_decay, .. } if weight_decay != 0.0 => { params[i] = params[i].mul_scalar(T::one() - lr * T::from_f64(weight_decay))?.sub(&update.mul_scalar(lr)?)?; }
                _ => params[i] = params[i].sub(&update.mul_scalar(lr)?)?,
            }
        }
        Ok(())
    }
}


```

### Dependency lockfiles

Exact dependency resolution files are included in full below.

#### `Cargo.lock`

- 148 bytes; 7 lines; SHA-256 `ee4b79ecd392d970916518e0d2d08366c53f9fa386c210b1d32eac094cab2fbd`.

```text
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "NieR"
version = "0.1.0"
```
