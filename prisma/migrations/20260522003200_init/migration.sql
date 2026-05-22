/*
  Warnings:

  - You are about to drop the column `cleanliness` on the `bathroom` table. All the data in the column will be lost.
  - You are about to drop the column `paper` on the `bathroom` table. All the data in the column will be lost.
  - You are about to drop the `message` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `rating` on table `bathroom` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `bathroom` DROP COLUMN `cleanliness`,
    DROP COLUMN `paper`,
    ADD COLUMN `status` VARCHAR(191) NOT NULL DEFAULT 'good',
    MODIFY `rating` DOUBLE NOT NULL DEFAULT 5;

-- DropTable
DROP TABLE `message`;

-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'student',
    `color` VARCHAR(191) NOT NULL DEFAULT '#FF5733',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `User_username_key`(`username`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Report` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `bathroomId` INTEGER NOT NULL,
    `userId` INTEGER NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `comment` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_bathroomId_fkey` FOREIGN KEY (`bathroomId`) REFERENCES `Bathroom`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
