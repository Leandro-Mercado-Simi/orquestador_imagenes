const MOCK_USERS = [
  {
    email: "admin@admin.com",
    password: "admin123",
    user: {
      id: "1",
      name: "Dr. García",
      email: "admin@admin.com",
      role: "admin",
    },
  },
  {
    email: "operador@operador.com",
    password: "oper123",
    user: {
      id: "2",
      name: "Lic. Rodríguez",
      email: "operador@operador.com",
      role: "operator",
    },
  },
];

const MOCK_DELAY_MS = 300; // simula latencia de red

// JWT simulado 

const buildFakeToken = (userId: string) =>
  `mock.${btoa(JSON.stringify({ sub: userId, iat: Date.now() }))}.signature`;

export const mockLogin = async (
  email: string,
  password: string,
): Promise<{ token: string; user: (typeof MOCK_USERS)[0]["user"] }> => {
  await new Promise((res) => setTimeout(res, MOCK_DELAY_MS));

  const match = MOCK_USERS.find((u) => u.email === email && u.password === password);

  if (!match) throw new Error("Credenciales inválidas");

  return {
    token: buildFakeToken(match.user.id),
    user: match.user,
  };
};
