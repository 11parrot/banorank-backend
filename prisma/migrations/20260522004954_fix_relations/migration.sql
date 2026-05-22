-- DropForeignKey
ALTER TABLE `report` DROP FOREIGN KEY `Report_bathroomId_fkey`;

-- DropForeignKey
ALTER TABLE `report` DROP FOREIGN KEY `Report_userId_fkey`;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_bathroomId_fkey` FOREIGN KEY (`bathroomId`) REFERENCES `Bathroom`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `report` RENAME INDEX `Report_bathroomId_fkey` TO `Report_bathroomId_idx`;

-- RenameIndex
ALTER TABLE `report` RENAME INDEX `Report_userId_fkey` TO `Report_userId_idx`;
