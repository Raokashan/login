export function isAuthenticated(req) {
  const token = req.cookies.get("token");
  return !!token;
}