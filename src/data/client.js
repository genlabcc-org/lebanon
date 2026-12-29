import { CLIENTS, PROJECTS, SCHEDULE } from './admin'

/* The sample signed-in client. With a real server, it must send only this
   client's own records: never the build budget, costs or other clients. */
export const CLIENT = CLIENTS.find(({ name }) => name === 'Nour Aoun')
export const CLIENT_PROJECTS = PROJECTS.filter(({ name }) => CLIENT.projects.includes(name))
export const CLIENT_SCHEDULE = SCHEDULE.filter(({ person }) => person === CLIENT.name)
export { default as CLIENT_AVATAR } from '../assets/images/client-avatar.jpg'
