CREATE TABLE IF NOT EXISTS `buzzer_addcoin_history` (
  `refNo` varchar(50) DEFAULT NULL,
  `identifier` varchar(50) DEFAULT NULL,
  `amount` int(11) DEFAULT NULL,
  `time` varchar(50) DEFAULT NULL,
  UNIQUE KEY `refNo` (`refNo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;