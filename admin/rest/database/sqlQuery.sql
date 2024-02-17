

-- Create tour package table --
CREATE TABLE `wlph`.`tour_package` ( `id` INT(11) NOT NULL AUTO_INCREMENT , `title` VARCHAR(100) NOT NULL , `description` INT(11) NOT NULL , `label` TEXT NOT NULL , `page` VARCHAR(100) NOT NULL , `cover` VARCHAR(100) NOT NULL , `categoryId` INT(11) NOT NULL , `tourTypeId` INT(11) NOT NULL , `duration` VARCHAR(100) NOT NULL , `cancellation` TEXT NOT NULL , `itinerary` TEXT NOT NULL , `addon` INT(11) NOT NULL , `notes` TEXT NOT NULL , `inclusion` TEXT NOT NULL , `exclusion` TEXT NOT NULL , `pickup` TEXT NOT NULL , `reviews` TEXT NOT NULL , `images` TEXT NOT NULL , `rates` TEXT NOT NULL , `url` TEXT NOT NULL , `modified` DATETIME NOT NULL , `modifiedBy` INT(11) NOT NULL , `created` DATETIME NOT NULL , `createdBy` INT(11) NOT NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;

-- Create tour type --
CREATE TABLE `wlph`.`tour_type` ( `id` INT(11) NOT NULL AUTO_INCREMENT , `title` VARCHAR(100) NOT NULL , `description` TEXT NOT NULL , `created` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (`id`)) ENGINE = InnoDB;

-- Insert tour type data --
INSERT INTO `tour_type` (`id`, `title`, `description`, `created`) VALUES ('', 'Day tour', 'Day Tour', CURRENT_TIMESTAMP);
INSERT INTO `tour_type` (`id`, `title`, `description`, `created`) VALUES (NULL, '2D1N Tour', '2 days 1 Night Tour', CURRENT_TIMESTAMP);
INSERT INTO `tour_type` (`id`, `title`, `description`, `created`) VALUES (NULL, '3D2N Tour', '3 days 2 Nights Tour', CURRENT_TIMESTAMP);
INSERT INTO `tour_type` (`id`, `title`, `description`, `created`) VALUES (NULL, '4D3N Tour', '4 days 3 Nights Tour', CURRENT_TIMESTAMP);
INSERT INTO `tour_type` (`id`, `title`, `description`, `created`) VALUES (NULL, '5D4N Tour', '5 days 4 Nights Tour', CURRENT_TIMESTAMP);

-- create tour category --
CREATE TABLE `wlph`.`tour_category` ( `id` INT(11) NOT NULL AUTO_INCREMENT , `title` VARCHAR(100) NOT NULL , `description` TEXT NOT NULL , `created` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , PRIMARY KEY (`id`)) ENGINE = InnoDB;

-- create tour inclusion --
CREATE TABLE `wlph`.`tour_inclusion` ( `id` INT(11) NOT NULL AUTO_INCREMENT , `title` VARCHAR(100) NOT NULL , `description` TEXT NOT NULL , `label` VARCHAR(100) NOT NULL , `created` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP , PRIMARY KEY (`id`)) ENGINE = InnoDB;

-- tour rates --
CREATE TABLE `wlph`.`tour_rate` ( `id` INT(11) NOT NULL AUTO_INCREMENT , `tourId` INT(11) NOT NULL , `description` VARCHAR(100) NOT NULL , `guestCount` INT(11) NOT NULL , `rate` FLOAT NOT NULL , PRIMARY KEY (`id`)) ENGINE = InnoDB;

CREATE TABLE `place_attraction` (
  `id` int(11) NOT NULL,
  `tittle` int(100) NOT NULL,
  `description` text NOT NULL,
  `label` varchar(100) NOT NULL,
  `itineraryId` int(11) NOT NULL,
  `entranceFee_local` float NOT NULL,
  `entranceFee_foreign` float NOT NULL,
  `entranceFee_night` float NOT NULL,
  `parkingFee` float NOT NULL,
  `locationId` int(11) NOT NULL,
  `modfiedBy` int(11) NOT NULL,
  `modifed` datetime NOT NULL,
  `createdBy` int(11) NOT NULL,
  `created` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `place_attraction`
--
ALTER TABLE `place_attraction`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `place_attraction`
--
ALTER TABLE `place_attraction`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;