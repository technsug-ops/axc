-- K386 TEDARİKÇİYE İADE (02.12.2026) — yalnız EKLEME: StockMovement'a bir sütun,
-- Compensation'a iki sütun, StockMovementType enum'unun SONUNA bir değer
-- (MySQL ENUM sıralıdır; değer sona eklendiği için mevcut satırlar değişmez).

-- AlterTable
ALTER TABLE `StockMovement` ADD COLUMN `compensationId` VARCHAR(191) NULL,
    MODIFY `type` ENUM('INITIAL', 'PURCHASE_IN', 'SALE_OUT', 'RETURN_IN', 'EXCHANGE_OUT', 'ADJUSTMENT', 'COUNT_CORRECTION', 'SALE_CANCEL_IN', 'SUPPLIER_RETURN') NOT NULL;

-- AlterTable
ALTER TABLE `Compensation` ADD COLUMN `settledAmount` DECIMAL(18, 4) NULL,
    ADD COLUMN `supplierReturnReason` ENUM('FIYAT_DEGISIMI', 'ARIZA', 'PARCA_EKSIGI', 'GARANTI', 'DIGER') NULL;

-- AlterTable
ALTER TABLE `StockAdjustmentReason` MODIFY `movementType` ENUM('INITIAL', 'PURCHASE_IN', 'SALE_OUT', 'RETURN_IN', 'EXCHANGE_OUT', 'ADJUSTMENT', 'COUNT_CORRECTION', 'SALE_CANCEL_IN', 'SUPPLIER_RETURN') NOT NULL DEFAULT 'ADJUSTMENT';

-- CreateIndex
CREATE INDEX `StockMovement_compensationId_idx` ON `StockMovement`(`compensationId`);

-- AddForeignKey
ALTER TABLE `StockMovement` ADD CONSTRAINT `StockMovement_compensationId_fkey` FOREIGN KEY (`compensationId`) REFERENCES `Compensation`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
