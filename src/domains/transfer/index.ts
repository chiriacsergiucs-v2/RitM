// transfer domain public surface (EN-3: src/app reaches it only through this file). F-023 import; the F-060 export
// still lives in strength (G-038).
export * from './model/index.ts';
export { transferData, type ReadError, type TransferData } from './data/index.ts';
export * from './ui/index.ts';
