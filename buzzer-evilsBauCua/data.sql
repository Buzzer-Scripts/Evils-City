CREATE TABLE IF NOT EXISTS `buzzer_baucua` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bet` longtext DEFAULT NULL,
  `dice` longtext DEFAULT NULL,
  `time` int(11) DEFAULT NULL,
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;