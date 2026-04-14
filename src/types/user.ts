export interface User {
  id: string
  name: string
  age: number
  info: {
    position: 'front-end' | 'back-end' | 'full-stack'
    isActive: boolean
  }
}