interface IRoutesConfig {
  [name: string]: IRouteConfig;
}

interface IRouteConfig {
  name: string;
  path: string;
  title: string;
}

export const ROUTES_CONFIG: IRoutesConfig = {
  HOME: {
    name: 'Home',
    path: '',
    title: 'Home Page',
  },
  TODOS: {
    name: 'Todos',
    path: 'todos',
    title: 'Todos',
  },
};
