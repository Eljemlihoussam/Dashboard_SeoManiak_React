export const ROLES = ['Admin', 'Editor', 'Viewer'];

export const INITIAL_USERS = [
  {
    id: 'u-1',
    name: 'Houssam eljemli',
    email: 'houssam.eljemli@gmail.com',
    role: 'Admin',
    status: 'Actif',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
  {
    id: 'u-2',
    name: 'Akram ss',
    email: 'akram.ss@gmail.com',
    role: 'Editor',
    status: 'Actif',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
  },
  {
    id: 'u-3',
    name: 'Yasser Bou ',
    email: 'yasser.bou@gmail.com',
    role: 'Viewer',
    status: 'Inactif',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
];

