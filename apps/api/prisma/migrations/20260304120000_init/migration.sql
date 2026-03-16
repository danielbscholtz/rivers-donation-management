-- CreateTable
CREATE TABLE `Donation` (
  `id` VARCHAR(191) NOT NULL,
  `donorName` VARCHAR(191) NOT NULL,
  `amountCents` INTEGER NOT NULL,
  `source` VARCHAR(191) NOT NULL,
  `donatedAt` DATETIME(3) NOT NULL,
  `externalRef` VARCHAR(191) NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,

  UNIQUE INDEX `Donation_externalRef_key`(`externalRef`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
