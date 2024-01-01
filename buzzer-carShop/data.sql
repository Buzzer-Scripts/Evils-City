CREATE TABLE `buzzer_carshop` (
  `name` varchar(50) NOT NULL,
  `label` varchar(50) DEFAULT NULL,
  `price` int(11) DEFAULT 1000,
  `stock` int(11) DEFAULT 10,
  `maxstock` int(11) DEFAULT 10,
  `maxspeed` int(11) DEFAULT 250,
  `timeboost` int(11) DEFAULT 3,
  `fuelmax` int(11) DEFAULT 60,
  `category` varchar(50) DEFAULT 'all',
  `imgurl` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

INSERT INTO `buzzer_carshop` (`name`, `label`, `price`, `stock`, `maxstock`, `maxspeed`, `timeboost`, `fuelmax`, `category`, `imgurl`) VALUES
('t20', 't20', 1000, 0, 10, 250, 3, 60, 'super', 'https://cdn.discordapp.com/attachments/1101392998228566122/1114879796707594250/T20-GTAV-front-removebg-preview.png'),
('vectre', 'vectre', 1000, 9, 10, 200, 5, 100, 'premium', 'https://cdn.discordapp.com/attachments/1101392998228566122/1114912001454522499/Vectre-GTAO-front-removebg-preview.png');

ALTER TABLE `buzzer_carshop`
  ADD PRIMARY KEY (`name`),
  ADD KEY `name` (`name`);
