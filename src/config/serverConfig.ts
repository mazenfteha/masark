export default () => ({
  frontendUrl: process.env.FRONTEND_URL,
  port: parseInt(process.env.PORT ?? "3000", 10),
  backendUrl: process.env.BACKEND_URL,
})
