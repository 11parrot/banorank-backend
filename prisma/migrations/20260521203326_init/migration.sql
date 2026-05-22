-- CreateTable
CREATE TABLE `Bathroom` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `tower` VARCHAR(191) NOT NULL,
    `rating` DOUBLE NULL,
    `paper` BOOLEAN NOT NULL DEFAULT true,
    `cleanliness` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
