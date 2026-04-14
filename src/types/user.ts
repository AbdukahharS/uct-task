export interface User {
  id: number
  name: string
  age: number
  info: {
    position: 'front-end' | 'back-end' | 'full-stack'
    isActive: boolean
  }
}