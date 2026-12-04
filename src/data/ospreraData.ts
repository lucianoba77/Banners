export interface ProvincialDelegation {
  id: string;
  province: string;
  phones: string[];
  altLines?: string;
}

export const PROVINCIAL_DELEGATIONS: ProvincialDelegation[] = [
  {
    id: 'sede-central',
    province: 'Sede Central (CABA)',
    phones: ['(011) 4312-2500'],
    altLines: 'Atención nacional: 0800 777 8725',
  },
  {
    id: 'buenos-aires',
    province: 'Buenos Aires',
    phones: ['(0221) 412-2500', '(0221) 452-6664', '(0221) 452-6681', '(0221) 452-6678', '(0221) 452-9201'],
    altLines: '0810-222-6817 / 0810-222-6818',
  },
  {
    id: 'catamarca',
    province: 'Catamarca',
    phones: ['(0383) 445-3050', '(0383) 443-0097'],
  },
  {
    id: 'chaco',
    province: 'Chaco',
    phones: ['(0362) 442-0018', '(0362) 443-8803', '(0362) 442-7776'],
  },
  {
    id: 'chubut',
    province: 'Chubut',
    phones: ['(0280) 443-6013', '(0280) 443-5193', '(0280) 443-0952', '(0280) 443-0925'],
  },
  {
    id: 'cordoba',
    province: 'Córdoba',
    phones: ['(0351) 589-9000'],
  },
  {
    id: 'corrientes',
    province: 'Corrientes',
    phones: ['(0379) 442-2486', '(0379) 442-5735'],
  },
  {
    id: 'entre-rios',
    province: 'Entre Ríos',
    phones: ['(0343) 423-0335', '(0343) 484-0273', '(0343) 432-0750', '(0343) 421-8371'],
  },
  {
    id: 'formosa',
    province: 'Formosa',
    phones: ['(0370) 443-0743', '(0370) 442-6004 (Int. 101)'],
  },
  {
    id: 'jujuy',
    province: 'Jujuy',
    phones: ['(0388) 423-0951', '(0388) 424-4377'],
  },
  {
    id: 'la-pampa',
    province: 'La Pampa',
    phones: ['(02954) 42-5024'],
  },
  {
    id: 'la-rioja',
    province: 'La Rioja',
    phones: ['(0380) 446-8792', '(0380) 442-4618'],
    altLines: 'Celular: (0380) 424-3310',
  },
  {
    id: 'mendoza',
    province: 'Mendoza',
    phones: ['(0261) 431-1719', '(0261) 431-2009', '(0261) 431-8712'],
  },
  {
    id: 'misiones',
    province: 'Misiones',
    phones: ['(0376) 443-0242'],
  },
  {
    id: 'neuquen',
    province: 'Neuquén',
    phones: ['(0299) 443-1936', '(0299) 443-0990', '(0299) 477-1903', '(0299) 478-1562'],
  },
  {
    id: 'rio-negro',
    province: 'Río Negro',
    phones: ['(0298) 442-5788', '(0298) 443-5771'],
  },
  {
    id: 'salta',
    province: 'Salta',
    phones: ['(0387) 495-4261', '(0387) 431-1145', '(0387) 432-1117', '(0387) 431-5127'],
  },
  {
    id: 'san-juan',
    province: 'San Juan',
    phones: ['(0264) 421-5175', '(0264) 422-0872', '(0264) 421-1451'],
  },
  {
    id: 'san-luis',
    province: 'San Luis',
    phones: ['(0266) 442-6981', '(0266) 444-2206'],
  },
  {
    id: 'santa-cruz',
    province: 'Santa Cruz',
    phones: ['(02966) 42-0883', '(02966) 42-0809'],
    altLines: 'Caleta Olivia / Comodoro: (0297) 487-0070 / 487-0084',
  },
  {
    id: 'santa-fe',
    province: 'Santa Fe',
    phones: ['(0342) 452-9801', '(0342) 455-1458', '(0342) 455-1524', '(0342) 456-4918'],
  },
  {
    id: 'santiago-del-estero',
    province: 'Santiago del Estero',
    phones: ['(0385) 423-1583'],
  },
  {
    id: 'tierra-del-fuego',
    province: 'Tierra del Fuego',
    phones: ['(02964) 42-4578', '(02901) 43-5194'],
    altLines: 'Río Grande / Ushuaia',
  },
  {
    id: 'tucuman',
    province: 'Tucumán',
    phones: ['(0381) 430-8189', '(0381) 430-1848', '(0381) 422-6898', '(0381) 430-7599'],
  },
];
