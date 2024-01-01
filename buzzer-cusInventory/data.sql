CREATE TABLE IF NOT EXISTS `buzzer_inventory` (
  `owner` varchar(50) NOT NULL,
  `inventory` longtext DEFAULT '[]',
  PRIMARY KEY (`owner`),
  KEY `owner` (`owner`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

CREATE TABLE IF NOT EXISTS `buzzer_inventory_hotbar` (
  `owner` varchar(50) NOT NULL,
  `inventory` longtext DEFAULT NULL,
  PRIMARY KEY (`owner`),
  KEY `owner` (`owner`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;