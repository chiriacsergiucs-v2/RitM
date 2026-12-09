// food public surface (contracts.md §4; F-006, F-014, F-017, F-032, F-033). Other areas reach food only through this
// file (EN-3).
export type {
  Basis,
  DayTotalLine,
  DayTotals,
  EnergyOnlyInput,
  EnergyUnit,
  FoodEntry,
  FoodEntryInput,
  FoodError,
  LabelEntryInput,
  PreparationState,
} from './model/index.ts';
export {
  addDecimals,
  computePortionEnergy,
  formatDayTotals,
  formatEnergy,
  prefillCopy,
  validateFoodEntryInput,
  type EnergyOnlyDraft,
  type FoodEntryDraft,
  type LabelEntryDraft,
} from './model/index.ts';
export { foodData, type FoodData, type FoodDay } from './data/index.ts';
export { foodTrainerReads, type FoodTrainerReads } from './data/trainer.ts';
export {
  ClientFoodDayScreen,
  EnergyOnlyScreen,
  FoodDayScreen,
  FoodDaySummary,
  FoodEntryScreen,
  LabelEntryScreen,
  type FoodContext,
  type FoodNav,
  type LabelEntryMode,
} from './ui/index.ts';
